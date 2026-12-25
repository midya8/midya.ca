import type { PolicyBlock } from "../data/zipcrate";
import { zipcrate } from "../data/zipcrate";

const LINK_PATTERN = /(support@midya\.ca|Security Policy|Support Policy)/g;

function LinkedText({ text }: { text: string }) {
  const parts = text.split(LINK_PATTERN);
  return (
    <>
      {parts.map((part, index) => {
        if (part === zipcrate.supportEmail) {
          return (
            <a key={`${part}-${index}`} href={`mailto:${zipcrate.supportEmail}`}>
              {part}
            </a>
          );
        }
        if (part === "Security Policy") {
          return (
            <a key={`${part}-${index}`} href="/zipcrate/security">
              {part}
            </a>
          );
        }
        if (part === "Support Policy") {
          return (
            <a key={`${part}-${index}`} href="/zipcrate/support">
              {part}
            </a>
          );
        }
        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </>
  );
}

function PolicyBlockView({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "p":
      return (
        <p>
          <LinkedText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <LinkedText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <LinkedText text={item} />
            </li>
          ))}
        </ol>
      );
  }
}

export function PolicyBody({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <div className="zipcrate-policy">
      {blocks.map((block, index) => (
        <PolicyBlockView key={`${block.type}-${index}`} block={block} />
      ))}
    </div>
  );
}
