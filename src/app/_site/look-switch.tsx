"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Preview only (29 Nov 2026, Jibril: "a green and a brown version… for both"): a switch between the Ramadan page's
 * green (olive and cream, the poster skin) and the earlier brown design, across every page, the Ramadan page included.
 * Green is the site as built; brown takes the poster skin off (`data-skin` and `.skin-1448`). The choice is remembered
 * while browsing, and `?look=brown` or `?look=green` in the address sets it. Not for the live site.
 */
type Look = "green" | "brown";
const KEY = "rt-look";

function apply(look: Look) {
  const root = document.documentElement;
  if (look === "brown") {
    root.removeAttribute("data-skin");
    document.querySelectorAll(".skin-1448").forEach((el) => {
      el.classList.remove("skin-1448");
      el.classList.add("skin-was-1448");
    });
  } else {
    root.setAttribute("data-skin", "1448");
    document.querySelectorAll(".skin-was-1448").forEach((el) => {
      el.classList.remove("skin-was-1448");
      el.classList.add("skin-1448");
    });
  }
  root.setAttribute("data-look", look);
}

export function LookSwitch() {
  const pathname = usePathname();
  const [look, setLook] = useState<Look>("green");

  useEffect(() => {
    let start: Look = "green";
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("look");
      const saved = window.localStorage.getItem(KEY);
      start = fromUrl === "brown" || fromUrl === "green" ? fromUrl : saved === "brown" ? "brown" : "green";
      window.localStorage.setItem(KEY, start);
    } catch {}
    setLook(start);
  }, []);

  // Every page change brings fresh markup with the skin on it, so apply the choice again.
  useEffect(() => {
    apply(look);
    const again = requestAnimationFrame(() => apply(look));
    return () => cancelAnimationFrame(again);
  }, [look, pathname]);

  const choose = (next: Look) => {
    setLook(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {}
  };

  return (
    <div className="look-switch" role="group" aria-label="Colour version (preview)">
      <span>Colour</span>
      <button type="button" aria-pressed={look === "green"} onClick={() => choose("green")}>
        <i style={{ background: "#45442e" }} /> Green
      </button>
      <button type="button" aria-pressed={look === "brown"} onClick={() => choose("brown")}>
        <i style={{ background: "#3a2a20" }} /> Brown
      </button>
    </div>
  );
}
