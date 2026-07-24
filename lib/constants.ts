export const APP_NAME = "RO Toolbox";
export const APP_DESCRIPTION = "Quick reference tools for Ragnarok Online players";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Race Finder", href: "/race" },
  { label: "Binary Calculator", href: "/binary" },
];
