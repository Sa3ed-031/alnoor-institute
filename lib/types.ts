import type { LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string };

export type Reason = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Stat = {
  num: string;
  title: string;
};
