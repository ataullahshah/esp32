'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { users, terminals, transactions, config } from "@/lib/data";
import { Users, Terminal, Wallet, Activity } from "lucide-react";

export function StatsCards() {
    const totalUsers = users.length;
    const activeTerminals = terminals.filter(t => t.status === 'active').length;
    const totalTransactionVolume = transactions.reduce((acc, tx) => tx.status === 'completed' ? acc + tx.amount : acc, 0);
    const systemBalance = config.system_balance;

    const stats = [
        { title: "Total Users", value: totalUsers, icon: Users, change: "+2 this month" },
        { title: "Active Terminals", value: activeTerminals, icon: Terminal, change: `${terminals.length} total` },
        { title: `Transaction Volume (${config.currency})`, value: `${totalTransactionVolume.toLocaleString('en-US', {maximumFractionDigits: 0})}`, icon: Wallet, change: "+12% from last month" },
        { title: `System Balance (${config.currency})`, value: systemBalance.toLocaleString('en-US', {maximumFractionDigits: 0}), icon: Activity, change: "Live system funds" },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map(stat => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
