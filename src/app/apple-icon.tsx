import { ImageResponse } from "next/og";
import { MarkTile } from "./MarkTile";

// The size iOS uses for home screen icons; iOS rounds the corners itself
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const AppleIcon = () => new ImageResponse(<MarkTile />, size);

export default AppleIcon;
