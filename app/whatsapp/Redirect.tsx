"use client";

import { useEffect } from "react";

// Espera ~1 s para que GA4 / Google Ads registren la visita antes de salir.
export default function Redirect({ to }: { to: string }) {
  useEffect(() => {
    const t = setTimeout(() => window.location.replace(to), 1000);
    return () => clearTimeout(t);
  }, [to]);
  return null;
}
