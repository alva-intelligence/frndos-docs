/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2 PaginatorNavLink. The
 * v3 pager cards are text only, so the label carries no arrow; custom.css and
 * styles.module.css control the layout.
 */
import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

export default function PaginatorNavLink(props) {
  const { permalink, title, subLabel, isNext } = props;
  return (
    <Link
      className={clsx(
        "pagination-nav__link",
        isNext ? "pagination-nav__link--next" : "pagination-nav__link--prev",
      )}
      to={permalink}
    >
      {subLabel && <div className="pagination-nav__sublabel">{subLabel}</div>}
      <div className={clsx("pagination-nav__label", styles.label)}>{title}</div>
    </Link>
  );
}
