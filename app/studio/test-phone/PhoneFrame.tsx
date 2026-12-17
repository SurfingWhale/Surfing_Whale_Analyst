// app/studio/test-phone/PhoneFrame.tsx
"use client";

import { useEffect, useState } from "react";
import { testModeOn } from "../test/gate";

/** The studio at 390 by 844, an iPhone's screen, inside a computer's page. */
export function PhoneFrame() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => setOn(testModeOn()), []);
  if (on === null) return null;
  if (!on) {
    return (
      <main className="min-h-screen grid place-items-center p-6 text-[13px] text-fg-muted">
        Test mode is not on for this address. Add ?test to the address on a preview, or start a local build with
        STUDIO_TEST=1.
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-bg-muted grid place-items-center p-6">
      <iframe
        src="/studio?test"
        title="Studio at phone width"
        width={390}
        height={844}
        className="rounded-[28px] border border-border bg-bg shadow-sm"
      />
    </main>
  );
}
