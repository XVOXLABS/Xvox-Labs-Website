"use client";

import Link from "next/link";
import { VOX_HREF, openVox } from "@/lib/actions";
import ArrowLabel from "@/components/ui/Arrow/Arrow";

// Footer link: "#vox" opens the Vox chat; everything else is a normal route.
export default function FooterLink({ link, className }) {
  if (link.href === VOX_HREF) {
    return (
      <button type="button" className={className} onClick={openVox}>
        <ArrowLabel>{link.label}</ArrowLabel>
      </button>
    );
  }
  return (
    <Link href={link.href} className={className}>
      <ArrowLabel>{link.label}</ArrowLabel>
    </Link>
  );
}
