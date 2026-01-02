'use client';
import { transactions as allTransactions, config } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Transaction } from '@/lib/types';
import { ArrowRight } from "lucide-react";

interface TransactionsTableProps {
  title: string;
  limit?: number;
}

export function TransactionsTable({ title, limit }: TransactionsTableProps) {
    const transactions = limit ? allTransactions.slice(0, limit) : allTransactions;

    return (
        <Card>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              A log of all payments and transfers in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {transactions.map((tx: Transaction) => (
                  <div key={tx.id} className="flex items-center">
                    <div className="flex items-center gap-2">
                        <p className="text-sm font-medium w-20 truncate">{tx.from}</p>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm font-medium w-20 truncate">{tx.to}</p>
                    </div>
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">{tx.action || tx.type}</p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {tx.type.replace('_', ' ').toLowerCase()}
                      </p>
                    </div>
                    <div className={`ml-auto font-medium text-foreground`}>
                        {config.currency} {Number(tx.amount).toFixed(2)}
                    </div>
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>
    );
}
