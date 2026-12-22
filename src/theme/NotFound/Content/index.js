/** 404 with the Help Center frnd face. Copy matches the theme's defaults. */
import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import Heading from "@theme/Heading";
import FrndFace from "@site/src/components/FrndFace";
import styles from "./styles.module.css";

export default function NotFoundContent({ className }) {
  return (
    <main className={clsx("container margin-vert--xl", styles.notFound, className)}>
      <FrndFace face="sad" size={72} />
      <Heading as="h1">
        <Translate id="theme.NotFound.title" description="The title of the 404 page">
          Page Not Found
        </Translate>
      </Heading>
      <p>
        <Translate id="theme.NotFound.p1" description="The first paragraph of the 404 page">
          We could not find what you were looking for.
        </Translate>
      </p>
      <p>
        <Link to="/docs/intro">Browse the Guides</Link>
      </p>
    </main>
  );
}
