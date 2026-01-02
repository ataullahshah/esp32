'use client';
import { transactions as allTransactions } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Transaction } from '@/lib/types';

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
                    <div className="flex items-center">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={tx.fromUserAvatar || ''} alt="Sender" />
                        <AvatarFallback>{tx.fromUserName ? tx.fromUserName.charAt(0) : 'S'}</AvatarFallback>
                      </Avatar>
                      <span className="mx-2 text-muted-foreground">&rarr;</span>
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={tx.toUserAvatar || ''} alt="Receiver" />
                        <AvatarFallback>{tx.toUserName ? tx.toUserName.charAt(0) : 'R'}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">{tx.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {tx.fromUserName} to {tx.toUserName}
                      </p>
                    </div>
                    <div className={`ml-auto font-medium text-foreground`}>
                        PKR {tx.amount.toFixed(2)}
                    </div>
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>
    );
}
