import { marked, type Tokens } from "marked";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

marked.use({
  gfm: true,
  breaks: false,
  renderer: {
    heading({ tokens, depth, text }: Tokens.Heading) {
      const id = slugify(text);
      const inner = this.parser.parseInline(tokens);
      return `<h${depth} id="${escapeHtml(id)}">${inner}</h${depth}>\n`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
      const external =
        /^https?:\/\//.test(href) && !href.startsWith("https://midya.ca");
      const extra = external ? ' rel="noopener noreferrer"' : "";
      return `<a href="${escapeHtml(href)}"${titleAttr}${extra}>${text}</a>`;
    },
  },
});

export function renderMarkdown(source: string): string {
  const html = marked.parse(source, { async: false }) as string;
  return html.replaceAll("<table>", '<div class="zc-table-wrap"><table>').replaceAll(
    "</table>",
    "</table></div>",
  );
}
