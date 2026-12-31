"use client";

import { CodeXml } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="art" aria-hidden="true" dir="ltr">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <motion.div
        className="art-icon"
        initial={false}
        animate={{ rotate: -12, y: reduceMotion ? 0 : [0, -6, 0] }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut" }}
      >
        <CodeXml size={72} strokeWidth={1.5} />
      </motion.div>
      <div className="code-card panel">
        <div className="window-bar">
          <i />
          <i />
          <i />
          <span>developer.ts</span>
        </div>
        <pre>
          <b>const</b>
          {" developer = {\n  name: "}
          <em>&apos;Alireza Chizari&apos;</em>
          {",\n  stack: ["}
          <em>&apos;React&apos;</em>
          {", "}
          <em>&apos;Next.js&apos;</em>
          {"],\n};"}
        </pre>
      </div>
    </div>
  );
}
