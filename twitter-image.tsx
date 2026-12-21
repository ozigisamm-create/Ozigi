import { renderShareImage } from "@/lib/og";

export const alt = "AI Book Visibility & Marketing Specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
