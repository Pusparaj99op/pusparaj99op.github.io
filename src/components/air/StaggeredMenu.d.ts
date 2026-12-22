import type { MouseEvent, ReactNode } from 'react';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  panelBackground?: string;
  panelColor?: string;
  panelBorder?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  hideHeader?: boolean;
  isOpen?: boolean;
  onItemClick?: (e: MouseEvent<HTMLAnchorElement>, item: StaggeredMenuItem) => void;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export declare const StaggeredMenu: (props: StaggeredMenuProps) => ReactNode;
export default StaggeredMenu;
