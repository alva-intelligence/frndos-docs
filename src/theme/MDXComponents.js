import React from "react";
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

const TableCell = ({ className, ...props }) => (
  <td
    {...props}
    className={
      textLength(props.children) <= TABLE_LABEL_MAX_LENGTH
        ? [className, "hc-table-label"].filter(Boolean).join(" ")
        : className
    }
  />
);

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
