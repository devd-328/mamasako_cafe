"use client";

import { useEffect } from "react";

// All story-page scroll animation. With reduced motion the page shows its final state.
export function StoryMotion() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    // Highlighter strokes draw in when the phrase is on screen
    const hl = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("on"); hl.unobserve(e.target); }
    }), { threshold: 1, rootMargin: "0px 0px -15% 0px" });
    document.querySelectorAll(".hl").forEach((el) => hl.observe(el));
    cleanups.push(() => hl.disconnect());

    // Chapter rail: mark the chapter crossing the middle of the screen
    const links = document.querySelectorAll<HTMLAnchorElement>(".rail a");
    const rail = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
    }), { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("[data-chapter]").forEach((s) => rail.observe(s));
    cleanups.push(() => rail.disconnect());

    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      cleanups.push(() => mm.revert());

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 861px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => gsap.from(el, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" },
        }));

        gsap.to(".progress", { scaleX: 1, ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true } });

        gsap.from(".story-intro h1 span", { yPercent: 100, opacity: 0, duration: 1, stagger: 0.15, ease: "power4.out" });

        // Ch 1: shutters swing open, window glows, olive branch drifts
        gsap.timeline({ scrollTrigger: { trigger: "#ch1", start: "top 65%", end: "center 45%", scrub: 1 } })
          .fromTo("#ch1 .shutter.l", { scaleX: 1 }, { scaleX: 0.12, transformOrigin: "left center" })
          .fromTo("#ch1 .shutter.r", { scaleX: 1 }, { scaleX: 0.12, transformOrigin: "right center" }, "<")
          .fromTo("#ch1 .glow", { opacity: 0 }, { opacity: 1 }, "<.2");
        gsap.fromTo("#ch1 .olive", { y: 60 }, { y: -40, ease: "none",
          scrollTrigger: { trigger: "#ch1", start: "top bottom", end: "bottom top", scrub: true } });

        // Ch 2: coffee pours and fills the cup (pinned on wide screens)
        gsap.timeline({ scrollTrigger: wide
            ? { trigger: "#ch2", start: "top top", end: "+=120%", pin: true, scrub: 1 }
            : { trigger: "#ch2", start: "top 60%", end: "bottom 70%", scrub: 1 } })
          .fromTo("#ch2 .pour", { scaleY: 0, opacity: 1 }, { scaleY: 1, transformOrigin: "center top", duration: 0.4 })
          .fromTo("#ch2 .coffee", { y: 190 }, { y: 20, ease: "none", duration: 1.4 }, "<.2")
          .from("#ch2 .beat", { opacity: 0.15, stagger: 0.45, duration: 0.3 }, "<")
          .to("#ch2 .pour", { scaleY: 0, transformOrigin: "center bottom", duration: 0.3 })
          .fromTo("#ch2 .art-heart", { scale: 0, transformOrigin: "center" }, { scale: 1, duration: 0.3 });

        // Ch 3: the tray of cookies slides in beside the cup
        gsap.timeline({ scrollTrigger: { trigger: "#ch3", start: "top 70%", end: "center 50%", scrub: 1 } })
          .fromTo("#ch3 .tray", { xPercent: -120 }, { xPercent: 0, ease: "power2.out" })
          .from("#ch3 .tray use", { rotate: -90, transformOrigin: "center", stagger: 0.08 }, "<");

        // Ch 4: the name spells itself out
        gsap.timeline({ scrollTrigger: wide
            ? { trigger: "#ch4", start: "top top", end: "+=100%", pin: true, scrub: 1 }
            : { trigger: "#ch4", start: "top 70%", end: "center 50%", scrub: 1 } })
          .from("#ch4 .name-word span", { yPercent: 110, stagger: 0.1 })
          .from("#ch4 .meaning, #ch4 .small", { y: 30, opacity: 0, stagger: 0.2 });

        // Ch 5: the route draws itself Sicily → London → Karachi
        const route = document.querySelector<SVGPathElement>("#ch5 .route");
        if (route) {
          const len = route.getTotalLength();
          gsap.timeline({ scrollTrigger: { trigger: "#ch5", start: "top 60%", end: "bottom 75%", scrub: 1 } })
            .fromTo(route, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", duration: 3 })
            .from("#ch5 .stop", { scale: 0, transformOrigin: "center", stagger: 1.2, duration: 0.4 }, 0);
        }
      });
    })();

    return () => { cancelled = true; cleanups.forEach((c) => c()); };
  }, []);

  return null;
}
