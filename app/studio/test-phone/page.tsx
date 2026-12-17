// app/studio/test-phone/page.tsx
// The studio's test mode in a phone-sized frame, for a check on a computer.
// Only exists in a test build (see app/studio/test/testMode.ts); on the live
// site this address is a 404.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhoneFrame } from "./PhoneFrame";

export const metadata: Metadata = {
  title: "Studio test · phone",
  robots: { index: false, follow: false, nocache: true },
};

export default function TestPhonePage() {
  if (!process.env.STUDIO_TEST) notFound();
  return <PhoneFrame />;
}
