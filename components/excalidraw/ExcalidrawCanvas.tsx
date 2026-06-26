"use client";

import { useEffect, useRef, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import "@excalidraw/excalidraw/index.css";

export function ExcalidrawCanvas({ reportId }: { reportId: string }) {
  const storageKey = `excalidraw-scene-${reportId}`;
  const apiRef = useRef<ExcalidrawImperativeAPI | null>(null);
  const [initialData, setInitialData] = useState<{ elements: unknown[]; appState: Record<string, unknown> } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    setInitialData(stored ? JSON.parse(stored) : { elements: [], appState: {} });
  }, [storageKey]);

  function handleChange(elements: readonly unknown[], appState: Record<string, unknown>) {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ elements, appState: { viewBackgroundColor: appState.viewBackgroundColor } })
    );
  }

  if (!initialData) return null;

  return (
    <div className="h-[calc(100vh-220px)] min-h-[480px] border border-border rounded-md overflow-hidden">
      <Excalidraw
        excalidrawAPI={(api) => (apiRef.current = api)}
        initialData={initialData as never}
        onChange={handleChange as never}
      />
    </div>
  );
}
