import React, { useState } from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import FrndFace from "./index";
import styles from "./topbar.module.css";

/** The one animated face on a page: blinks at rest, smiles and presses on hover. */
export default function TopbarFace() {
  const [isHovered, setIsHovered] = useState(false);
  const show = () => setIsHovered(true);
  const hide = () => setIsHovered(false);

  return (
    <Link
      to={useBaseUrl("/docs/intro")}
      className={styles.link}
      aria-label="Help Center home"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <FrndFace face={isHovered ? "happy" : "default"} size={32} anim="idle" />
    </Link>
  );
}
