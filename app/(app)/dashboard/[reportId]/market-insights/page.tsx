"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { useReport } from "@/lib/hooks/useReport";

export default function MarketInsightsPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, error } = useReport(reportId);

  if (error && !report) return <p className="text-red-500">{error}</p>;
  if (!report) return <p className="text-text-secondary animate-pulse">Loading…</p>;

  const { userBaseWtp } = report.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Market Insights</h1>
        <p className="text-text-secondary text-sm">Estimated user base and willingness to pay</p>
      </div>

      {!userBaseWtp ? (
        <Card>
          <p className="text-text-secondary text-sm">
            Market insights haven&apos;t run yet — head to AI Research to kick off the pipeline.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <p className="text-text-secondary text-xs mb-1">Addressable User Base</p>
            <p className="text-2xl font-semibold mb-2">{userBaseWtp.addressableUserBase}</p>
            <p className="text-text-secondary text-sm leading-relaxed">{userBaseWtp.userBaseReasoning}</p>
          </Card>
          <Card>
            <p className="text-text-secondary text-xs mb-1">Willingness to Pay</p>
            <p className="text-2xl font-semibold mb-2">{userBaseWtp.willingnessToPay.split(",")[0]}</p>
            <p className="text-text-secondary text-sm leading-relaxed">{userBaseWtp.willingnessToPay}</p>
          </Card>
        </div>
      )}
    </div>
  );
}
