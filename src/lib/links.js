/** A link counts as "set" when it is a non-empty http(s) or mailto URL. */
export function hasLink(url) {
  return typeof url === 'string' && /^(https?:|mailto:)/.test(url.trim());
}
