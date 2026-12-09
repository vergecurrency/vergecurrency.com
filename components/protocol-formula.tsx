import katex from "katex";

export function ProtocolFormula({
  expression,
  caption,
}: {
  expression: string;
  caption: string;
}) {
  const html = katex.renderToString(expression, {
    displayMode: true,
    output: "htmlAndMathml",
    throwOnError: true,
    strict: "error",
    trust: false,
  });
  return (
    <figure className="protocol-equation">
      <div
        className="equation-scroll"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX renders developer-owned expressions with trust disabled.
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
