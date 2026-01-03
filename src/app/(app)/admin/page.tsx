import React, { Suspense } from "react";
import { StatsCards } from "@/components/admin/stats-cards";
import { TransactionsTable } from "@/components/admin/transactions/transactions-table";
import { SystemUsageChart } from "@/components/admin/system-usage-chart";
import { Skeleton } from "@/components/ui/skeleton";

function AdminOverview() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Admin Overview</h2>
      </div>
      <StatsCards />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <SystemUsageChart />
        <div className="col-span-4 lg:col-span-3">
          <TransactionsTable title="Recent System Transactions" limit={5} />
        </div>
      </div>
    </div>
  );
}


export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<Skeleton className="h-full w-full" />}>
      <AdminOverview />
    </Suspense>
  );
}
