import { useEffect, useState, type ReactNode } from "react";

const visit = { started: false };

interface Props {
  animation: "page-fade" | "section-slide";
  className?: string;
  children: ReactNode;
}

/** Animates content in, except on the first page, which must paint immediately. */
export default function Enter({ animation, className = "", children }: Props) {
  const [animate] = useState(() => visit.started);
  useEffect(() => { visit.started = true; }, []);
  return <div className={`${animate ? animation : ""} ${className}`.trim() || undefined}>{children}</div>;
}
