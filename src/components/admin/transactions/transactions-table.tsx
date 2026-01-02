'use client';
import { transactions as allTransactions, config, users as allUsers, merchants } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from '@/lib/types';
import { ArrowRight, User, ShoppingCart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TransactionsTableProps {
  title: string;
  limit?: number;
}

const getPartyName = (id: string) => {
    const user = allUsers.find(u => u.card_id === id);
    if (user) return user.name;
    const merchant = Object.values(merchants).find(m => m.name.toLowerCase().includes(id.toLowerCase()));
    if (merchant) return merchant.name;
    if (id === 'ADMIN_PANEL' || id === 'ADMIN') return 'Admin';
    return id;
}

const getPartyAvatar = (id: string) => {
    const user = allUsers.find(u => u.card_id === id);
    if (user) return <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>;
    if (Object.keys(merchants).includes(id)) return <ShoppingCart className="h-5 w-5 text-muted-foreground" />;
    return <User className="h-5 w-5 text-muted-foreground" />;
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
            <div className="space-y-6">
              {transactions.map((tx: Transaction) => (
                  <div key={tx.id} className="flex items-center">
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                           {getPartyAvatar(tx.from)}
                        </Avatar>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <Avatar className="h-8 w-8">
                           {getPartyAvatar(tx.to)}
                        </Avatar>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-sm font-medium leading-none capitalize">
                        {tx.action || tx.type.replace(/_/g, ' ').toLowerCase()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {getPartyName(tx.from)} to {getPartyName(tx.to)}
                      </p>
                    </div>
                    <div className={`ml-auto font-medium text-foreground text-sm`}>
                        {config.currency} {Number(tx.amount).toFixed(2)}
                    </div>
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>
    );
}
