import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { practice } from "../data/practice";

interface MobileMenuProps {
  onClose: () => void;
}

const links = [
  ["/", "Home"],
  ["/our-team", "Our Team"],
  ["/patient-info", "Patient Information"],
  ["/periodontal-disease", "Periodontal Disease"],
  ["/non-surgical-procedures", "Non-Surgical"],
  ["/surgical-procedures", "Surgical"],
  ["/tmj", "TMJ"],
  ["/referring-doctors", "Referring Doctors"],
  ["/contact", "Contact"],
];

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  const [closing, setClosing] = useState(false);

  // Slide out before the menu is removed.
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, 300);
    return () => clearTimeout(timer);
  }, [closing, onClose]);
  const close = () => setClosing(true);

  // A native modal keeps keyboard focus inside the menu and closes on Escape.
  useEffect(() => {
    const menu = dialog.current!;
    menu.showModal();
    return () => menu.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Navigation menu"
      onCancel={(event) => { event.preventDefault(); close(); }}
      data-closing={closing || undefined}
      className="menu-slide fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-white text-gray-900 overflow-y-auto"
    >
      <div className="min-h-full flex flex-col p-6 sm:p-8">
        <div className="flex justify-end">
          <button type="button" onClick={close} className="min-h-11 text-sm uppercase tracking-widest font-medium">CLOSE —</button>
        </div>
        <nav aria-label="Main" className="flex flex-col gap-5 my-8">
          {links.map(([path, label]) => (
            <Link key={path} to={path} onClick={close} className="text-3xl sm:text-4xl font-display italic hover:pl-4 transition-all">{label}</Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-gray-100 pt-8 space-y-2">
          <p className="text-sm text-gray-600 uppercase tracking-widest">{practice.shortName}</p>
          <a href={practice.phoneHref} className="inline-block py-2 text-lg text-gray-800 underline underline-offset-4">{practice.phone}</a>
        </div>
      </div>
    </dialog>
  );
}
