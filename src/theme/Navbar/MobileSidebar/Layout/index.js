/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2
 * Navbar/MobileSidebar/Layout. The stock drawer slides between the primary
 * menu (navbar links) and the secondary menu (docs tree). The v3 mobile frame
 * shows both at once: links first, the Guides tree below, in one scrolling
 * column. Slide state and the "Back to main menu" button are not used.
 */
import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

export default function NavbarMobileSidebarLayout({
  header,
  primaryMenu,
  secondaryMenu,
}) {
  return (
    <div className="navbar-sidebar">
      {header}
      <div className={clsx("navbar-sidebar__items", styles.stack)}>
        <div className="navbar-sidebar__item menu">{primaryMenu}</div>
        <div className="navbar-sidebar__item menu">{secondaryMenu}</div>
      </div>
    </div>
  );
}
