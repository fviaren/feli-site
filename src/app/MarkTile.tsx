// ImageResponse can't read CSS variables, so the generated images repeat
// the dark palette's tokens
export const DARK_PALETTE = {
  ink: "#0f2233",
  muted: "#a8b4bd",
  turquoise: "#6fd6ca",
  paper: "#f9faf8",
  gold: "#d8ae55",
} as const;

// The drops mark on an ink tile, drawn for the generated app icons. The
// drops are bigger than in the Mark component, so they still read at 16px.
type MarkTileProps = {
  /** Corner radius in px; leave out where the platform rounds the icon */
  radius?: number;
};

export const MarkTile = ({ radius = 0 }: MarkTileProps) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      background: DARK_PALETTE.ink,
      borderRadius: radius,
    }}
  >
    <svg width="100%" height="100%" viewBox="0 0 64 64">
      <circle cx="21" cy="40" r="11" fill={DARK_PALETTE.turquoise} />
      <circle cx="39" cy="26" r="7" fill={DARK_PALETTE.paper} />
      <circle cx="51" cy="15" r="4.5" fill={DARK_PALETTE.gold} />
    </svg>
  </div>
);
