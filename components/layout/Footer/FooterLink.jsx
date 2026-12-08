"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { VOX_HREF, externalProps, openVox } from "@/lib/actions";
import ArrowLabel from "@/components/ui/Arrow/Arrow";

// Footer link: "#vox" opens the Vox chat; outside addresses open in a new tab. The link for the page being
// read is marked (owner, Dec 8, 2026), also on the pages under it, such as one marketplace product.
export default function FooterLink({ link, className }) {
  const pathname = usePathname();
  const current = pathname === link.href ? "page" : pathname.startsWith(`${link.href}/`) ? "true" : undefined;
  if (link.href === VOX_HREF) {
    return (
      <button type="button" className={className} onClick={openVox}>
        <ArrowLabel>{link.label}</ArrowLabel>
      </button>
    );
  }
  return (
    <Link href={link.href} className={className} aria-current={current} {...externalProps(link.href)}>
      <ArrowLabel>{link.label}</ArrowLabel>
    </Link>
  );
}
