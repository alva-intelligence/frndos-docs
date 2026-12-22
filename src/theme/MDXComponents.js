import React from "react";
import { useLocation } from "@docusaurus/router";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useDoc } from "@docusaurus/theme-common/internal";
import DocItemTOCMobile from "@theme-original/DocItem/TOC/Mobile";
import MDXComponents from "@theme-original/MDXComponents";
import FrndFace from "@site/src/components/FrndFace";
import CodeBlock from "@theme-original/CodeBlock";
import Details from "@theme/Details";
import Tabs from "@theme-original/Tabs";
import TabItem from "@theme-original/TabItem";
import DocCardList from "@theme-original/DocCardList";
import { Video, S3Video, YouTube } from "@site/src/components/MediaEmbed";

// A first-column label this short stays on one line; longer cells wrap.
const TABLE_LABEL_MAX_LENGTH = 32;

const textLength = (node) =>
  React.Children.toArray(node).reduce(
    (total, child) =>
      total +
      (typeof child === "string" || typeof child === "number"
        ? String(child).length
        : textLength(child.props?.children)),
    0
  );

// Docs only: the blog feeds are built from the rendered post HTML, which must
// not change with the site skin.
const TableCell = ({ className, ...props }) => {
  const isDocsPage = useLocation().pathname.startsWith("/docs/");
  const isLabel =
    isDocsPage && textLength(props.children) <= TABLE_LABEL_MAX_LENGTH;

  return (
    <td
      {...props}
      className={
        isLabel
          ? [className, "hc-table-label"].filter(Boolean).join(" ")
          : className
      }
    />
  );
};

const DocTocUnderTitle = () => {
  const { toc, frontMatter } = useDoc();

  return !frontMatter.hide_table_of_contents && toc.length > 0 ? (
    <DocItemTOCMobile />
  ) : null;
};

// The v3 mobile frame puts "On this page" under the title, and the title is part
// of the MDX body. Client only, so the search index does not pick it up; until
// then the theme's own copy above the article stays (custom.css).
const PageTitle = (props) => {
  const isBrowser = useIsBrowser();
  const { pathname } = useLocation();
  const isDocsPage = pathname.startsWith("/docs/");
  // Rendered here, not in intro.mdx, so TinaCMS authors cannot drop it.
  const isWelcome = pathname.replace(/\/$/, "") === "/docs/intro";
  const Title = MDXComponents.h1;

  return (
    <>
      {isWelcome && (
        // Room above for the headset, which sits outside the key.
        <div style={{ margin: "36px 0 20px" }}>
          <FrndFace face="happy" size={72} />
        </div>
      )}
      <Title {...props} />
      {isBrowser && isDocsPage && <DocTocUnderTitle />}
    </>
  );
};

export default {
  ...MDXComponents,
  h1: PageTitle,
  td: TableCell,
  Details: Details,
  CodeBlock: CodeBlock,
  Tabs: Tabs,
  TabItem: TabItem,
  Admonition: MDXComponents.admonition,
  DocCardList: DocCardList,
  Video: Video,
  S3Video: S3Video,
  YouTube: YouTube,
};
