import type { Metadata } from "next";
import { Caveat, Fraunces, Poppins } from "next/font/google";
import { getMenu } from "@/lib/menu";
import { CartProvider } from "@/components/site/cart";
import { FloatingUI, Footer, Header, Sprite } from "@/components/site/chrome";
import "./site.css";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-fraunces" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
const caveat = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-caveat" });

export const metadata: Metadata = {
  title: { default: "Mamasako Coffee & Cookie | Karachi", template: "%s | Mamasako Coffee & Cookie" },
  description: "Sicilian-style coffee, frappes and fresh cookies in Karachi. A free cookie with every cup of coffee.",
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const menu = await getMenu();
  return (
    <html lang="en" className={`${fraunces.variable} ${poppins.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        {/* lets CSS hide highlighter strokes until they animate in; without JS they just show */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Sprite />
        <CartProvider menu={menu}>
          <Header />
          {children}
          <Footer />
          <FloatingUI />
        </CartProvider>
      </body>
    </html>
  );
}
