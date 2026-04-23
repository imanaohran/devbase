import { useEffect } from "react";

const SITE_NAME = "Devbase";
const SITE_URL = "https://devbase.ba";
const DEFAULT_IMAGE = "https://devbase.ba/images/portfolio/Ordering.png";
const DEFAULT_TYPE = "website";
const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

type UsePageSeoOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  robots?: string;
};

function upsertMetaByName(name: string, content: string) {
  let meta = document.head.querySelector(
    `meta[name="${name}"]`,
  ) as HTMLMetaElement | null;

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", content);
}

function upsertMetaByProperty(property: string, content: string) {
  let meta = document.head.querySelector(
    `meta[property="${property}"]`,
  ) as HTMLMetaElement | null;

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
}

function resolveCanonicalUrl(path?: string) {
  if (!path) {
    return new URL(window.location.pathname, SITE_URL).toString();
  }

  try {
    return new URL(path).toString();
  } catch {
    return new URL(path, SITE_URL).toString();
  }
}

export function usePageSeo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = DEFAULT_TYPE,
  robots = DEFAULT_ROBOTS,
}: UsePageSeoOptions) {
  useEffect(() => {
    const canonicalUrl = resolveCanonicalUrl(path);

    document.title = title;
    document.documentElement.lang = "en";

    upsertCanonical(canonicalUrl);

    upsertMetaByName("description", description);
    upsertMetaByName("author", SITE_NAME);
    upsertMetaByName("robots", robots);
    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", title);
    upsertMetaByName("twitter:description", description);
    upsertMetaByName("twitter:image", image);

    upsertMetaByProperty("og:type", type);
    upsertMetaByProperty("og:site_name", SITE_NAME);
    upsertMetaByProperty("og:url", canonicalUrl);
    upsertMetaByProperty("og:title", title);
    upsertMetaByProperty("og:description", description);
    upsertMetaByProperty("og:image", image);
  }, [description, image, path, robots, title, type]);
}
