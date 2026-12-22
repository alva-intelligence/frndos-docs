import React from "react";
import { useLocation } from "@docusaurus/router";
import MDXComponents from "@theme-original/MDXComponents";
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

export default {
  ...MDXComponents,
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
