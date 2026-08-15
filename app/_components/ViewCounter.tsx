"use client";

import { useEffect, useState, useRef } from "react";

export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);
  const fetched = useRef(false);

  useEffect(() => {
    // StrictMode deduplication
    if (fetched.current) return;
    fetched.current = true;

    const fetchViews = async () => {
      try {
        const res = await fetch("/api/views", {
          method: "POST",
        });
        if (res.ok) {
          const data = await res.json();
          setViews(data.views);
        } else {
          setViews(1500); // Fallback
        }
      } catch (error) {
        setViews(1500); // Fallback
      }
    };

    fetchViews();
  }, []);

  return (
    <span className="uppercase">
      Visits: {views !== null ? views.toLocaleString() : "..."}
    </span>
  );
}
