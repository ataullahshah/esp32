'use client';
import { transactions, users as allUsers, config } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function RecentTransactions() {
    const { user } = useAuth();

    if (!user) return null;
    
    const recentTransactions = transactions
        .filter(tx => tx.from === user.card_id || tx.to === user.card_id)
        .slice(0, 5);

    return (
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              You were involved in {recentTransactions.length} recent transactions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentTransactions.map((tx) => {
                const isSender = tx.from === user.card_id;
                
                const otherPartyId = isSender ? tx.to : tx.from;
                const otherPartyUser = allUsers.find(u => u.card_id === otherPartyId || u.name === otherPartyId) || { name: otherPartyId };

                const amountPrefix = isSender && tx.type !== 'BALANCE_UPDATE' ? '-' : '+';
                const amountColor = isSender && tx.type !== 'BALANCE_UPDATE' ? 'text-red-500' : 'text-green-500';

                return (
                  <div key={tx.id} className="flex items-center">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback>{otherPartyUser.name ? otherPartyUser.name.charAt(0) : '?'}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">{tx.action || tx.item || tx.type.replace(/_/g, ' ')}</p>
                      <p className="text-sm text-muted-foreground">
                        {isSender ? `To: ${otherPartyUser.name}` : `From: ${otherPartyUser.name}`}
                      </p>
                    </div>
                    <div className={`ml-auto font-medium ${amountColor}`}>
                        {amountPrefix}{config.currency} {Number(tx.amount).toFixed(2)}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>        </Card>
    );
}
