// app/studio/preview/page.tsx
// "See as reader" (PRD E3): the study being written, laid out the way the
// public page lays it out, in a frame the studio sizes to a phone or a
// computer. Nothing comes from the server: the studio leaves the draft in
// this browser's storage and this page reads it there, so a draft is never
// published to be looked at.
import type { Metadata } from "next";
import { ReaderPreview } from "./ReaderPreview";

export const metadata: Metadata = {
  title: "Studio · preview",
  robots: { index: false, follow: false, nocache: true },
};

export default function PreviewPage() {
  return <ReaderPreview />;
}
