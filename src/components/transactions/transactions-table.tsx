'use client';
import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";
import { transactions as allTransactions } from "@/lib/data";
import { useAuth } from '@/hooks/use-auth';
import type { Transaction } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';

export function TransactionsTable() {
    const { user } = useAuth();
    const userTransactions = React.useMemo(() => 
        allTransactions.filter(tx => tx.fromUserId === user.id || tx.toUserId === user.id),
        [user.id]
    );

    const [transactions, setTransactions] = React.useState<Transaction[]>(userTransactions);
    const [filter, setFilter] = React.useState('all');
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 7;

    React.useEffect(() => {
        let filtered = userTransactions;
        if (filter !== 'all') {
            filtered = userTransactions.filter(tx => tx.type === filter);
        }
        setTransactions(filtered);
        setCurrentPage(1);
    }, [filter, userTransactions]);

    const totalPages = Math.ceil(transactions.length / itemsPerPage);
    const paginatedTransactions = transactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };
    
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>History</CardTitle>
                    <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="merchant">Merchant</SelectItem>
                            <SelectItem value="p2p">Peer-to-peer</SelectItem>
                            <SelectItem value="top-up">Top-up</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Transaction</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedTransactions.map((tx) => {
                            const isSender = tx.fromUserId === user.id;
                            const otherPartyUser = isSender
                                ? { name: tx.toUserName, avatar: tx.toUserAvatar }
                                : { name: tx.fromUserName, avatar: tx.fromUserAvatar };
                            const amountPrefix = isSender && tx.type !== 'top-up' ? '-' : '+';
                            const amountColor = isSender && tx.type !== 'top-up' ? 'text-red-500' : 'text-green-500';

                            return (
                                <TableRow key={tx.id}>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={otherPartyUser.avatar || ''} alt="Avatar" />
                                                <AvatarFallback>{otherPartyUser.name ? otherPartyUser.name.charAt(0) : '?'}</AvatarFallback>
                                            </Avatar>
                                            <div className="ml-4 space-y-1">
                                                <p className="text-sm font-medium leading-none">{tx.description}</p>
                                                <p className="text-sm text-muted-foreground">
                                                  {isSender ? `To: ${otherPartyUser.name}` : `From: ${otherPartyUser.name || 'External'}`}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">{tx.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={tx.status === 'completed' ? 'default' : tx.status === 'pending' ? 'secondary' : 'destructive'} className="capitalize bg-opacity-20">
                                            {tx.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{format(tx.timestamp, 'MMM d, yyyy')}</TableCell>
                                    <TableCell className={`text-right font-medium ${amountColor}`}>
                                      {amountPrefix}PKR {tx.amount.toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
                <div className="flex items-center justify-between pt-4">
                    <div className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                    </div>
                    <div className="space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
