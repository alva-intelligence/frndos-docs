/**
 * frnd face, Help Center variant: keycap D plus a pixel headset with mic.
 * Port of frnd-web `FrndFace` (Doop canvas "Identity · frnd face"). The headset
 * is for the Help Center only.
 */
import React from "react";
import clsx from "clsx";
import MAPS from "./maps";
import HEADSET from "./headset";
import styles from "./styles.module.css";

const PITCH = 10;

export default function FrndFace({ face = "default", size = 72, anim = "none", className }) {
  return (
    <span
      className={clsx(styles.face, anim === "idle" && styles.idle, className)}
      style={{ "--size": `${size}px`, "--lip": `${size / 12}px` }}
      aria-hidden="true"
    >
      <span className={styles.cap}>
        <svg className={styles.px} viewBox="-.5 -.5 150 90">
          {MAPS[face].map(([x, y, role]) => (
            <rect
              key={`${x}-${y}-${role}`}
              x={x * PITCH}
              y={y * PITCH}
              width={9}
              height={9}
              rx={2}
              className={role ? styles[role] : undefined}
            />
          ))}
        </svg>
      </span>
      <svg className={styles.headset} viewBox="0 0 28 30" shapeRendering="crispEdges">
        {HEADSET.map(([x, y, width, height, fill]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} fill={fill} />
        ))}
      </svg>
    </span>
  );
}
