const ALLOWED_RICH_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
]);

const RICH_TEXT_KEYS = new Set([
  "richText",
  "bodyHtml",
  "answer",
  "htmlContent",
]);

const URL_KEYS = new Set([
  "href",
  "url",
  "src",
  "image",
  "mobileImage",
  "desktopImage",
  "canonicalUrl",
  "ogImage",
  "logoUrl",
  "faviconUrl",
  "ctaHref",
  "secondaryHref",
  "primaryHref",
  "path",
  "to",
]);

export function sanitizeUrl(raw = "") {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const lower = trimmed.toLowerCase().replace(/[\u0000-\u001f\s]+/g, "");
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("data:text/html") ||
    lower.startsWith("data:application/")
  ) {
    return "";
  }

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }

  return "";
}

export function sanitizeRichText(html = "") {
  if (typeof html !== "string") return "";

  // Strip dangerous container elements completely with their inner content
  let clean = html
    .replace(/<\s*(script|style|iframe|object|embed|svg|math|form|input|textarea|button|select|meta|link|base)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|svg|math|form|input|textarea|button|select|meta|link|base)[^>]*\/?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  // Process remaining tags via strict allowlist
  clean = clean.replace(/<(\/?)([a-zA-Z0-9-]+)([^>]*)>/g, (match, closing, rawTag, rawAttrs) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_RICH_TAGS.has(tag)) {
      return "";
    }

    if (closing) {
      return `</${tag}>`;
    }

    if (tag === "br") {
      return "<br />";
    }

    if (tag === "a") {
      const hrefMatch = rawAttrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const safeHref = sanitizeUrl(
        hrefMatch ? hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || "" : ""
      );
      if (!safeHref) {
        return "<a>";
      }
      const isExternal = safeHref.startsWith("http://") || safeHref.startsWith("https://");
      const escapedHref = safeHref.replace(/"/g, "&quot;");
      return isExternal
        ? `<a href="${escapedHref}" target="_blank" rel="noopener noreferrer">`
        : `<a href="${escapedHref}">`;
    }

    return `<${tag}>`;
  });

  return clean.trim();
}

export function sanitizePlainText(input = "") {
  if (typeof input !== "string") return "";
  return input
    .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function sanitizeCmsValue(value, keyHint = "") {
  if (value === null || value === undefined) return value;

  if (typeof value === "string") {
    if (RICH_TEXT_KEYS.has(keyHint)) {
      return sanitizeRichText(value);
    }
    if (URL_KEYS.has(keyHint)) {
      return sanitizeUrl(value);
    }
    return sanitizePlainText(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeCmsValue(item, keyHint));
  }

  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") {
        continue;
      }
      out[k] = sanitizeCmsValue(v, k);
    }
    return out;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  return undefined;
}

export function normalizeSlug(raw = "") {
  return String(raw)
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}
