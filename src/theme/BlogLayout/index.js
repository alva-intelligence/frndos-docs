/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2 BlogLayout. Replaces
 * the Infima grid with the Guides layout: 272px sidebar, then a 720px article
 * and a 200px TOC slot centred as one group. The slot stays on pages without a
 * TOC so the article does not move between the list and a post.
 */
import React from "react";
import Layout from "@theme/Layout";
import BlogSidebar from "@theme/BlogSidebar";

export default function BlogLayout({ sidebar, toc, children, ...layoutProps }) {
  return (
    <Layout {...layoutProps}>
      <div className="hc-blog">
        <BlogSidebar sidebar={sidebar} />
        <div className="hc-blog__content">
          <main className="hc-blog__article">{children}</main>
          <div className="hc-blog__toc">{toc}</div>
        </div>
      </div>
    </Layout>
  );
}
