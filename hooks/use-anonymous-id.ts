"use client";

import { useEffect, useState } from "react";

const storageKey = "epi_anonymous_id";

export function useAnonymousId() {
  const [anonymousId, setAnonymousId] = useState<string>();

  useEffect(() => {
    const existing = window.localStorage.getItem(storageKey);
    if (existing) {
      setAnonymousId(existing);
      return;
    }

    const nextId = crypto.randomUUID();
    window.localStorage.setItem(storageKey, nextId);
    setAnonymousId(nextId);
  }, []);

  return anonymousId;
}
