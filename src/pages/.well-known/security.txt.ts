/** Sagt nach RFC 9116, wohin man Sicherheitslücken meldet. Die Website entsteht täglich neu, das Ablaufdatum wandert also mit. */
import { LINKS, SITE } from "../../content/site";

const HALF_YEAR = 182 * 86_400_000;

export const GET = () =>
  new Response(
    [
      "# Sicherheitslücke in Thesarium gefunden? Bitte über den privaten Meldeweg auf GitHub.",
      `Contact: ${LINKS.report}`,
      `Policy: ${LINKS.security}`,
      "Preferred-Languages: de, en",
      `Canonical: ${SITE.url}/.well-known/security.txt`,
      `Expires: ${new Date(Date.now() + HALF_YEAR).toISOString()}`,
      "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
