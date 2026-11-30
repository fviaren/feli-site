// The drops mark on an ink tile, drawn for the generated app icons.
// ImageResponse can't read CSS variables, so the colors repeat the dark
// palette's tokens: ink background, turquoise, paper and gold drops. The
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
      background: "#0f2233",
      borderRadius: radius,
    }}
  >
    <svg width="100%" height="100%" viewBox="0 0 64 64">
      <circle cx="21" cy="40" r="11" fill="#6fd6ca" />
      <circle cx="39" cy="26" r="7" fill="#f9faf8" />
      <circle cx="51" cy="15" r="4.5" fill="#d8ae55" />
    </svg>
  </div>
);
