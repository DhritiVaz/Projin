"use client";

import { useCallback, useEffect, useState } from "react";
import type { Prd, ReportData } from "@/lib/pipeline/types";

export type Report = {
  id: string;
  title: string;
  raw_idea: string;
  status: "in_progress" | "completed" | "approved";
  data: ReportData;
  prd: Prd | null;
};

export function useReport(reportId: string) {
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    const res = await fetch(`/api/reports/${reportId}`);
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Failed to load project");
      return null;
    }
    setReport(json.report);
    return json.report as Report;
  }, [reportId]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { report, setReport, error, refetch };
}
