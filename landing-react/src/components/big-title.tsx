type Props = { as: "h1" | "h2"; lines: string[]; className?: string };

/** Poster title: one word group per line, each rising out of its own slot. */
export function BigTitle({ as: Tag, lines, className = "" }: Props) {
  return (
    <Tag className={`big-title ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="line">
          <span style={{ animationDelay: `${0.05 + i * 0.09}s` }}>{line} </span>
        </span>
      ))}
    </Tag>
  );
}
