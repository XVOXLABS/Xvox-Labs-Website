"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logo, logoDisplayHeight } from "@/lib/brand";
import styles from "./Logo.module.css";

// Home link with the brand. `image` shows the logo file (the header); without it only the name is shown.
// The file is served as supplied (unoptimized), and its displayed size is set in the CSS module.
// On the homepage itself the link scrolls back to the top instead of navigating.
export default function Logo({ href = "/", height = logoDisplayHeight, image = false, priority = false, className, onNavigate }) {
  const pathname = usePathname();
  const ready = image && logo.src && logo.width && logo.height;

  const onClick = (e) => {
    // Modified clicks (new tab, new window) keep the browser's behaviour.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    onNavigate?.();
    if (pathname !== href) return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(window.history.state, "", href);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    // Wait a frame so an open menu has released its scroll lock.
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior }));
  };

  return (
    <Link href={href} className={className ? `${styles.logo} ${className}` : styles.logo} aria-label={`${logo.alt} home`} onClick={onClick}>
      {ready ? (
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={styles.image} preload={priority} unoptimized />
      ) : (
        <span className={styles.pending} style={{ height }} data-logo-pending="true">
          {logo.alt}
        </span>
      )}
    </Link>
  );
}
