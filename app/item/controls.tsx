"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function Controls() {
  const router = useRouter();
  return (
    <>
      <button onClick={() => window.history.pushState(null, "", "?open=1")}>
        1. pushState
      </button>
      <button onClick={() => router.refresh()}>2. refresh</button>
      <Link href="/">4. Home</Link>
    </>
  );
}
