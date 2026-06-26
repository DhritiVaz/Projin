"use client";

import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const ExcalidrawCanvas = dynamic(
  () => import("@/components/excalidraw/ExcalidrawCanvas").then((m) => m.ExcalidrawCanvas),
  { ssr: false, loading: () => <p className="text-text-secondary animate-pulse">Loading canvas…</p> }
);

export default function ExcalidrawPage() {
  const { reportId } = useParams<{ reportId: string }>();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Excalidraw</h1>
        <p className="text-text-secondary text-sm">
          Plan your ideas, systems, and user flows visually. Saved locally in this browser.
        </p>
      </div>
      <ExcalidrawCanvas reportId={reportId} />
    </div>
  );
}
