const docusaurusData = require("./config/docusaurus/index.json");

const lightCodeTheme = require("prism-react-renderer").themes.github;
const darkCodeTheme = require("prism-react-renderer").themes.dracula;

const getDocId = (doc) => {
  return doc
    .replace(/\.mdx?$/, "")
    .split("/")
    .slice(1)
    .join("/");
};

const getPageRoute = (page) => {
  return page
    .replace(/\.mdx?$/, "")
    .split("/")
    .slice(2)
    .join("/");
};

const getPath = (page) => {
  return page.replace(/\.mdx?$/, "");
};

const formatFooterItem = (item) => {
  if (item.title) {
    return {
      title: item.title,
      items: item.items.map((subItem) => {
        return formatFooterItem(subItem);
      }),
    };
  } else {
    let linkObject = {
      label: item.label,
    };

    if (item.to) {
      linkObject.to = getPath(item.to);
    } else if (item.href) {
      linkObject.href = item.href;
    } else {
      linkObject.to = "/blog";
    }

    return linkObject;
  }
};

const formatNavbarItem = (item, subnav = false) => {
  let navItem = {
    label: item.label,
  };

  if (!subnav) {
    navItem.position = item.position;
  }

  if (item.link === "external" && item.externalLink) {
    navItem.href = item.externalLink;
  }

  if (item.link === "blog") {
    navItem.to = "/blog";
  }

  if (item.link === "page" && item.pageLink) {
    navItem.to = getPageRoute(item.pageLink);
  }

  if (item.link === "doc" && item.docLink) {
    navItem.type = "doc";
    navItem.docId = getDocId(item.docLink);
  }

  if (item.items) {
    navItem.type = "dropdown";
    navItem.items = item.items.map((subItem) => {
      return formatNavbarItem(subItem, true);
    });
  }

  return navItem;
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: docusaurusData.title || "My Site",
  tagline: docusaurusData.tagline || "Dinosaurs are cool",
  url: docusaurusData.url || "https://tinasaurus.vercel.app/",
  baseUrl: "/",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  markdown: {
    // TinaCMS writes `image: ''` when an author clears the Thumbnail field.
    // Docusaurus validates `image` as a URL and fails the whole build on an
    // empty string, so treat empty as "no thumbnail".
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      if (result.frontMatter.image === "") delete result.frontMatter.image;
      return result;
    },
  },
  favicon: "img/favicon.ico",
  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
    localeConfigs: {
      en: { label: "English", direction: "ltr", htmlLang: "en-US" },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          exclude: ["**/.*", "**/_*.{md,mdx}"],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: "all",
            title: "frndOS What's New",
            description: "Product updates and changelog for frndOS",
            limit: 20,
            // Surface each post's `image` frontmatter as an <enclosure> in the
            // feed so the frndOS app home "What's New" list can render a
            // thumbnail. Docusaurus' default feed drops custom frontmatter.
            createFeedItems: async ({
              blogPosts,
              defaultCreateFeedItems,
              ...rest
            }) => {
              const items = await defaultCreateFeedItems({ blogPosts, ...rest });
              const siteUrl = rest.siteConfig?.url ?? "";
              return items.map((item) => {
                const post = blogPosts.find(
                  (p) =>
                    p.metadata.permalink &&
                    item.link &&
                    item.link.endsWith(p.metadata.permalink)
                );
                const image = post?.metadata?.frontMatter?.image;
                if (image) {
                  item.image = image.startsWith("http")
                    ? image
                    : `${siteUrl}${image.startsWith("/") ? "" : "/"}${image}`;
                }
                return item;
              });
            },
          },
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en"],
        indexDocs: true,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcutHint: false,
        searchBarPosition: "right",
      },
    ],
  ],

  plugins: [
    // Emits /llms.txt + /llms-full.txt (AI-readable Markdown of the docs) on build.
    require.resolve("./plugins/llms-txt"),
    // Suppress a cosmetic webpack warning from @easyops-cn/docusaurus-search-local:
    // its `proxiedGenerated` barrel re-exports via `export *` from a virtual
    // `@generated` module, which webpack's static analysis can't see through, so it
    // wrongly reports `removeDefaultStopWordFilter` as "not found". The export exists
    // at runtime (see .docusaurus/.../generated.js) — search works fine.
    () => ({
      name: "suppress-search-local-export-warning",
      configureWebpack() {
        return {
          ignoreWarnings: [
            (warning) =>
              warning.module?.resource?.includes(
                "@easyops-cn/docusaurus-search-local",
              ) && /removeDefaultStopWordFilter/.test(warning.message),
          ],
        };
      },
    }),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "light",
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: docusaurusData.title || "",
        logo: {
          alt: docusaurusData?.logo?.alt || "Help Center",
          src: docusaurusData?.logo?.src || "img/logo.svg",
          srcDark: docusaurusData?.logo?.srcDark || docusaurusData?.logo?.src || "img/logo.svg",
        },
        items: docusaurusData.navbar.map((item) => {
          return formatNavbarItem(item);
        }),
      },
      footer: {
        style: docusaurusData.footer?.style || "dark",
        links: docusaurusData.footer?.links.map((item) => {
          return formatFooterItem(item);
        }),
        copyright:
          `Copyright © ${new Date().getFullYear()} ` +
          (docusaurusData.footer?.copyright || docusaurusData.title),
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
