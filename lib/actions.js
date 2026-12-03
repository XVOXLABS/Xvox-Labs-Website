// Site-wide actions triggered from links in the prototype content.
// "#vox" in data/ means "open the Vox chat" (prototype #guide / data-ask), not a page.
export const VOX_HREF = "#vox";
export const OPEN_VOX_EVENT = "xvox:open-vox";
export const OPEN_CART_EVENT = "xvox:open-cart";
export const OPEN_CONTACT_EVENT = "xvox:open-contact";

export function openContact() {
  window.dispatchEvent(new CustomEvent(OPEN_CONTACT_EVENT));
}

export function openVox() {
  window.dispatchEvent(new CustomEvent(OPEN_VOX_EVENT));
}

export function openCart() {
  window.dispatchEvent(new CustomEvent(OPEN_CART_EVENT));
}

export function isExternal(href = "") {
  return /^https?:\/\//.test(href);
}

// Attributes for a link that leaves the site: it opens in a new tab.
export function externalProps(href) {
  return isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
