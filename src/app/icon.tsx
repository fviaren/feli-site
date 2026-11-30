import { ImageResponse } from "next/og";
import { MarkTile } from "./MarkTile";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// A PNG rather than an SVG favicon, which not every browser supports
const Icon = () => new ImageResponse(<MarkTile radius={7} />, size);

export default Icon;
