// Main navigation. `match` marks which URLs highlight the item. Three items stand left of the logo, three right.
import { SITE_LINKS } from "./site";

export const navLeft = [
  { name: "Learn", path: "/learn/", match: ["/learn", "/wiki"] },
  { name: "Gallery", path: "/gallery/", match: ["/gallery", "/cards"] },
  { name: "Decks", path: "/decks/", match: ["/decks"] },
];
export const navRight = [
  { name: "News", path: "/news/", match: ["/news"] },
  { name: "Play", path: "/play/", match: ["/play"] },
  ...(SITE_LINKS.discord ? [{ name: "Discord", path: SITE_LINKS.discord, match: [] as string[] }] : []),
];
