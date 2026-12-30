import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  width?: "fit-content" | "100%";
}

/** Scroll-in effect done in CSS, so content is visible without JavaScript. */
export default function Reveal({ children, width = "fit-content" }: Props) {
  return <div className="reveal max-w-full" style={{ width }}>{children}</div>;
}
