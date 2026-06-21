"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1800);
    document.body.style.overflow = "hidden";
    const releaseTimer = setTimeout(() => {
      document.body.style.overflow = "";
    }, 1900);
    return () => {
      clearTimeout(timer);
      clearTimeout(releaseTimer);
    };
  }, []);

  return (
    <div id="preloader" className={done ? "done" : ""}>
      <div className="pre-logo">
        <span className="pre-p">P</span>
        <span className="pre-d">D</span>
        <span className="pre-i">I</span>
      </div>
      <div className="pre-bar">
        <div className="pre-fill" />
      </div>
      <p className="pre-text">PRIME DESIGN INDIA</p>
    </div>
  );
}
