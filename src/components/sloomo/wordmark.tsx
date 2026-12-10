/**
 * The "Sloomo" name as a logo, matching the app (SloomoWordmark.swift, style C picked by the owner 12-09):
 * Fredoka bold, cream letters with a soft moon glow and two sleepy z's in moon yellow.
 * Needs the Fredoka variable (--font-sl-display) on a parent; falls back to the rounded system font.
 */
export function SloomoWordmark({ className = "", as: Tag = "span", id }: { className?: string; as?: "span" | "h2"; id?: string }) {
  return (
    <Tag id={id} className={`sl-wordmark ${className}`} aria-label="Sloomo">
      <span aria-hidden="true">Sloomo</span>
      <span aria-hidden="true" className="sl-wordmark-z">
        <span>z</span>
        <span>z</span>
      </span>
    </Tag>
  );
}
