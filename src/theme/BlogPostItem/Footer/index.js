/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2 BlogPostItem/Footer.
 * Tags are Badges. The list view always offers "Read more" because it shows
 * only each post's intro (custom.css), not a truncate marker.
 */
import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import { useBlogPost } from "@docusaurus/theme-common/internal";

export default function BlogPostItemFooter() {
  const { metadata, isBlogPostPage } = useBlogPost();
  const { tags, title, permalink } = metadata;

  if (isBlogPostPage && tags.length === 0) {
    return null;
  }

  return (
    <footer className="hc-post-footer">
      <ul className="hc-post-footer__tags">
        {tags.map((tag) => (
          <li key={tag.permalink}>
            <Link className="hc-badge" to={tag.permalink}>
              {tag.label}
            </Link>
          </li>
        ))}
      </ul>
      {!isBlogPostPage && (
        <Link
          className="hc-button-secondary"
          to={permalink}
          aria-label={translate(
            {
              id: "theme.blog.post.readMoreLabel",
              message: "Read more about {title}",
            },
            { title }
          )}
        >
          <Translate id="theme.blog.post.readMore">Read more</Translate>
        </Link>
      )}
    </footer>
  );
}
