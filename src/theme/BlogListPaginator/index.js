/**
 * Swizzled (eject) from @docusaurus/theme-classic 3.3.2 BlogListPaginator, so
 * the cards read like the Guides pager: small caption over a bold label.
 */
import React from "react";
import Translate, { translate } from "@docusaurus/Translate";
import PaginatorNavLink from "@theme/PaginatorNavLink";

export default function BlogListPaginator({ metadata }) {
  const { previousPage, nextPage } = metadata;

  return (
    <nav
      className="pagination-nav"
      aria-label={translate({
        id: "theme.blog.paginator.navAriaLabel",
        message: "Blog list page navigation",
      })}
    >
      {previousPage && (
        <PaginatorNavLink
          permalink={previousPage}
          subLabel={
            <Translate id="theme.blog.paginator.newerEntries">
              Newer entries
            </Translate>
          }
          title={
            <Translate id="hc.blog.paginator.previousPage">
              Previous page
            </Translate>
          }
        />
      )}
      {nextPage && (
        <PaginatorNavLink
          permalink={nextPage}
          subLabel={
            <Translate id="theme.blog.paginator.olderEntries">
              Older entries
            </Translate>
          }
          title={
            <Translate id="hc.blog.paginator.nextPage">Next page</Translate>
          }
          isNext
        />
      )}
    </nav>
  );
}
