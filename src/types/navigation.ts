import type { Route } from "next";

export type NavLink = {
  label: string;
  href: Route;
};

export type NavTile = NavLink & {
  /** File in `public/icons/nav`, without the extension. */
  icon: string;
};

/** A menu that opens a row of tiles, with a piece of brand art at the end. */
export type NavMenu = {
  label: string;
  href?: undefined;
  /** The start of the file name in `public/images/nav`, before "-pattern". */
  art: string;
  tiles: readonly NavTile[];
};

export type NavEntry = NavLink | NavMenu;

export type FooterGroup = {
  label: string;
  links: readonly NavLink[];
};
