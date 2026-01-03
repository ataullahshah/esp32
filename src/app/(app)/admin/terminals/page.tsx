import React, { Suspense } from "react";
import { TerminalsTable } from "@/components/admin/terminals/terminals-table";
import { Skeleton } from "@/components/ui/skeleton";

function AdminTerminalsContent() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Terminal Management</h2>
      </div>
      <TerminalsTable />
    </div>
  );
}

export default function AdminTerminalsPage() {
  return (
    <Suspense fallback={<Skeleton className="w-full h-96" />}>
      <AdminTerminalsContent />
    </Suspense>
  );
}
