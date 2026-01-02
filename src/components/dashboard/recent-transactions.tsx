'use client';
import Image from "next/image";
import { transactions } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function RecentTransactions() {
    const { user } = useAuth();
    const recentTransactions = transactions
        .filter(tx => tx.fromUserId === user.id || tx.toUserId === user.id)
        .slice(0, 5);

    return (
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              You made {recentTransactions.filter(tx => tx.fromUserId === user.id).length} transactions recently.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentTransactions.map((tx) => {
                const isSender = tx.fromUserId === user.id;
                const otherPartyUser = isSender ? 
                    { name: tx.toUserName, avatar: tx.toUserAvatar } : 
                    { name: tx.fromUserName, avatar: tx.fromUserAvatar };
                const amountPrefix = isSender ? '-' : '+';
                const amountColor = isSender ? 'text-red-500' : 'text-green-500';

                return (
                  <div key={tx.id} className="flex items-center">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={otherPartyUser.avatar || ''} alt="Avatar" />
                      <AvatarFallback>{otherPartyUser.name ? otherPartyUser.name.charAt(0) : '?'}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">{tx.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {isSender ? `To: ${otherPartyUser.name}` : `From: ${otherPartyUser.name}`}
                      </p>
                    </div>
                    <div className={`ml-auto font-medium ${amountColor}`}>
                        {amountPrefix}PKR {tx.amount.toFixed(2)}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>        </Card>
    );
}
