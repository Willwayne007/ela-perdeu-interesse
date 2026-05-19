"use client";

import { useEffect, useState } from "react";

export function useLiveCounter() {
  const [count, setCount] = useState(187);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCount((current) => current + Math.floor(Math.random() * 3));
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  return count;
}
