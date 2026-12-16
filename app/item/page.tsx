import { connection } from "next/server";
import { Suspense } from "react";
import { Controls } from "./controls";

async function Time() {
  await connection();
  return <p>Rendered at {new Date().toISOString()}</p>;
}

export default function Item() {
  return (
    <main>
      <h1>Item</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Time />
      </Suspense>
      <Controls />
    </main>
  );
}
