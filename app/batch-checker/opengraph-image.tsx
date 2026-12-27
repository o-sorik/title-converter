import { ImageResponse } from "next/og"
import { ogImageLayout } from "@/lib/og-image-layout"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Bulk Title Case Checker"

export default function Image() {
    return new ImageResponse(
        ogImageLayout({
            title: "Bulk Title Case Checker",
            subtitle: "Check multiple headlines at once for consistent capitalization",
        }),
        { ...size },
    )
}
