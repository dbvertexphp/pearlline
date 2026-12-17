const ALLOWED_TAGS = new Set([
  "P", "UL", "OL", "LI", "STRONG", "B", "EM", "I", "U", "BR",
  "H1", "H2", "H3", "H4", "H5", "H6", "SPAN", "DIV",
]);

// Keep only safe structural tags; drop all attributes (style/class/on*) and scripts.
const sanitizeHtml = (html) => {
  if (!html || typeof html !== "string") return "";
  const doc = new DOMParser().parseFromString(html, "text/html");

  const clean = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 8) {
        child.remove();
      } else if (child.nodeType === 1) {
        if (!ALLOWED_TAGS.has(child.tagName)) {
          if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED"].includes(child.tagName)) {
            child.remove();
            return;
          }
          clean(child);
          child.replaceWith(...Array.from(child.childNodes));
          return;
        }
        Array.from(child.attributes).forEach((a) => child.removeAttribute(a.name));
        clean(child);
      }
    });
  };

  clean(doc.body);
  // &nbsp; indentation junk from the editor -> normal spaces
  return doc.body.innerHTML.replace(/(&nbsp;\s*)+/g, " ").trim();
};

export default sanitizeHtml;