import { Button } from "@/components/ui/button";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <BalanceCard />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <AnalyticsChart />
            <RecentTransactions />
        </div>
    </div>
  );
}
