"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart";
import { LOGO, WHATSAPP, WHATSAPP_DISPLAY, pkr } from "@/lib/site";

const NAV = [
  ["/", "Home", "i-home"],
  ["/menu", "Menu", "i-cup"],
  ["/story", "Our Story", "i-book"],
  ["/cart", "My Cart", "i-cart"],
] as const;

const Icon = ({ id }: { id: string }) => <svg><use href={`#${id}`} /></svg>;

function Count() {
  const { count } = useCart();
  return <span className="badge-count" data-zero={count ? undefined : ""}>{count}</span>;
}

export function Header() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap hdr">
        <nav aria-label="Main">
          {NAV.slice(0, 3).map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Mamasako Coffee & Cookie" width={138} height={138} />
        </Link>
        <div className="hdr-right">
          <a className="pill" href={`https://wa.me/${WHATSAPP}`}>
            <Icon id="i-wa" /><span><small>Delivery</small><span className="num">{WHATSAPP_DISPLAY}</span></span>
          </a>
          <Link className="cart-btn" href="/cart" aria-label="My cart"><Icon id="i-cart" /><Count /></Link>
        </div>
      </div>
    </header>
  );
}

export function FloatingUI() {
  const path = usePathname();
  const { count, total } = useCart();
  return (
    <>
      <nav className="tabbar" aria-label="Quick">
        {NAV.map(([href, label, icon]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            <Icon id={icon} />{label}{href === "/cart" && <Count />}
          </Link>
        ))}
      </nav>
      {path !== "/cart" && (
        <Link className={`cartpill${count ? " show" : ""}`} href="/cart" tabIndex={count ? undefined : -1} aria-hidden={!count}>
          <b>{count}</b>View cart <span className="t">{pkr(total)}</span>
        </Link>
      )}
      <a className="wa-fab" href={`https://wa.me/${WHATSAPP}`} aria-label="Chat on WhatsApp"><Icon id="i-wa" /></a>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="" />
            <p>Born in Sicily, perfected in London, shared with Karachi. A free cookie with every cup.</p>
          </div>
          <div>
            <h3>Visit</h3>
            <p><span className="todo">Address and hours: to confirm</span></p>
            <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp {WHATSAPP_DISPLAY}</a>
          </div>
          <div>
            <h3>Explore</h3>
            {NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <a href="https://www.instagram.com/mamasako_coffee/">Instagram</a>
          </div>
        </div>
        <p className="legal">© Mamasako Coffee &amp; Cookie, Karachi</p>
      </div>
    </footer>
  );
}

export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="i-cart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M10 21h.01M17 21h.01" /></symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4Z" /></symbol>
      <symbol id="i-cup" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Zm12 1h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3m4-3v3" /></symbol>
      <symbol id="i-book" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 16V5m4 0h7" /></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4" /></symbol>
      <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></symbol>
    </svg>
  );
}
