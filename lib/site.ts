// shortcut: images are hot-linked from the live mamasako.pk; copy them to our own storage before launch
const U = "https://mamasako.pk/wp-content/uploads/";
export const LOGO = U + "2025/11/Yellow-and-Black-Circles-Arts-and-Crafts-Creative-Agency-Logo-e1763466866479.png";
export const HERO = U + "2026/02/Untitled-design-12-2.webp";
export const COOKIE_IMG = U + "2025/11/Untitled-design-16-300x300.png";

export const WHATSAPP = "923369306306";
export const WHATSAPP_DISPLAY = "0336 9306306";

export const pkr = (n: number) => "₨ " + n.toLocaleString("en-US");

// "0300 1234567" → "923001234567" so staff can open a WhatsApp chat with the customer.
export const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? "92" + d.slice(1) : d;
};
