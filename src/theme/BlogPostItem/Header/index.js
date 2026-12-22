/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2 BlogPostItem/Header.
 * One meta row: date · read time · avatar author.
 */
import React from "react";
import { translate } from "@docusaurus/Translate";
import { usePluralForm } from "@docusaurus/theme-common";
import {
  useBlogPost,
  useDateTimeFormat,
} from "@docusaurus/theme-common/internal";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import BlogPostItemHeaderTitle from "@theme/BlogPostItem/Header/Title";

function PostAuthor({ author }) {
  const imageUrl = useBaseUrl(author.imageURL);
  const content = (
    <>
      {author.imageURL && (
        <img className="hc-post-meta__avatar" src={imageUrl} alt="" />
      )}
      <span>{author.name}</span>
    </>
  );

  return (
    <span className="hc-post-meta__author">
      <span aria-hidden="true">·</span>
      {author.url ? (
        <Link className="hc-post-meta__author-link" href={author.url}>
          {content}
        </Link>
      ) : (
        <span className="hc-post-meta__author-link">{content}</span>
      )}
    </span>
  );
}

export default function BlogPostItemHeader() {
  const { metadata } = useBlogPost();
  const { date, readingTime, authors } = metadata;
  const { selectMessage } = usePluralForm();
  const dateTimeFormat = useDateTimeFormat({
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const minutes = Math.ceil(readingTime ?? 0);

  return (
    <header>
      <BlogPostItemHeaderTitle />
      <div className="hc-post-meta">
        <time dateTime={date}>{dateTimeFormat.format(new Date(date))}</time>
        {readingTime !== undefined && (
          <>
            <span aria-hidden="true">·</span>
            <span className="hc-post-meta__reading-time">
              {selectMessage(
                minutes,
                translate(
                  {
                    id: "theme.blog.post.readingTime.plurals",
                    message: "One min read|{readingTime} min read",
                  },
                  { readingTime: minutes }
                )
              )}
            </span>
          </>
        )}
        {authors.map((author) => (
          <PostAuthor key={author.name} author={author} />
        ))}
      </div>
    </header>
  );
}
