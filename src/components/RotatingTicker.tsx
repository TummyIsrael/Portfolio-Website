"use client";

import { ROTATING_HIGHLIGHTS } from "@/constants";
import { useEffect, useState } from "react";

export const RotatingTicker = ({ variant = "hero" }: { variant?: "hero" | "bar" }) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((current) => (current + 1) % ROTATING_HIGHLIGHTS.length);
        setVisible(true);
      }, 350);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const current = ROTATING_HIGHLIGHTS[index];

  if (variant === "bar") {
    return (
      <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 sm:gap-4 sm:px-6">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>

          <div
            className={`flex flex-wrap items-center justify-center gap-2 text-center transition-all duration-[350ms] ease-out sm:gap-3 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            <span className="text-xl font-black tabular-nums text-emerald-400 sm:text-2xl">
              {current.value}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 sm:text-sm">
              {current.label}
            </span>
            <span className="hidden text-zinc-600 sm:inline">·</span>
            <span className="hidden text-sm text-zinc-400 sm:inline">{current.detail}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mt-8 sm:mt-10 opacity-0"
      style={{ animation: "fadeIn 1s ease-out 0.8s forwards" }}
    >
      <div className="glass inline-flex w-full max-w-xl flex-col gap-1 rounded-2xl border border-emerald-500/10 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
        <div
          className={`min-w-[4.5rem] transition-all duration-[350ms] ease-out ${
            visible ? "translate-y-0 opacity-100 scale-100" : "translate-y-4 opacity-0 scale-95"
          }`}
        >
          <span className="block text-3xl font-black tabular-nums leading-none text-emerald-400 sm:text-4xl">
            {current.value}
          </span>
        </div>

        <div className="h-px w-full bg-white/10 sm:h-10 sm:w-px" />

        <div
          className={`flex-1 transition-all duration-[350ms] ease-out delay-75 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="text-sm font-bold uppercase tracking-wider text-white sm:text-base">
            {current.label}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500 sm:text-sm">{current.detail}</p>
        </div>
      </div>
    </div>
  );
};

export const RotatingRoleText = () => {
  const roles = ["web apps", "voting platforms", "traffic systems", "media vaults", "note tools"];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((current) => (current + 1) % roles.length);
        setVisible(true);
      }, 300);
    }, 2800);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <p
      className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-500 sm:text-lg md:text-xl opacity-0"
      style={{ animation: "fadeIn 1s ease-out 0.65s forwards" }}
    >
      I build{" "}
      <span className="relative inline-block min-w-[10ch] align-bottom">
        <span
          className={`inline-block font-bold text-emerald-400 transition-all duration-300 ${
            visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          {roles[index]}
        </span>
      </span>{" "}
      with precision and purpose.
    </p>
  );
};
