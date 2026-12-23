import { useEffect, useState } from "react";

// Reads the window width (replaces CSS media queries)
export default function useScreen() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return { tablet: w <= 960, phone: w <= 520 };
}