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
import { transactions as allTransactions, users as allUsers, config } from "@/lib/data";
import { useAuth } from '@/hooks/use-auth';
import type { Transaction, User } from '@/lib/types';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';

export function TransactionsTable() {
    const { user } = useAuth();
    
    const userTransactions = React.useMemo(() => 
        user ? allTransactions.filter(tx => tx.from === user.card_id || tx.to === user.card_id) : [],
        [user]
    );

    const [transactions, setTransactions] = React.useState<Transaction[]>(userTransactions);
    const [filter, setFilter] = React.useState('all');
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 7;

    React.useEffect(() => {
        let filtered = userTransactions;
        if (filter !== 'all') {
            filtered = userTransactions.filter(tx => tx.type.toLowerCase().includes(filter.toLowerCase()));
        }
        setTransactions(filtered);
        setCurrentPage(1);
    }, [filter, userTransactions]);

    if (!user) {
        return <p>Loading...</p>;
    }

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
                            <SelectItem value="BALANCE_ADJUSTMENT">Adjustment</SelectItem>
                            <SelectItem value="BALANCE_UPDATE">Update</SelectItem>
                            <SelectItem value="sample">Sample</SelectItem>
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
                            const isSender = tx.from === user.card_id;
                             const otherPartyId = isSender ? tx.to : tx.from;
                            const otherParty = allUsers.find(u => u.card_id === otherPartyId || u.name === otherPartyId) || { name: otherPartyId };

                            const amountPrefix = isSender && tx.type !== 'BALANCE_UPDATE' ? '-' : '+';
                            const amountColor = isSender && tx.type !== 'BALANCE_UPDATE' ? 'text-red-500' : 'text-green-500';

                            return (
                                <TableRow key={tx.id}>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <Avatar className="h-9 w-9">
                                                <AvatarFallback>{otherParty.name ? otherParty.name.charAt(0) : '?'}</AvatarFallback>
                                            </Avatar>
                                            <div className="ml-4 space-y-1">
                                                <p className="text-sm font-medium leading-none">{tx.action || tx.item || 'Transaction'}</p>
                                                <p className="text-sm text-muted-foreground">
                                                  {isSender ? `To: ${otherParty.name}` : `From: ${otherParty.name || 'External'}`}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">{tx.type.replace(/_/g, ' ').toLowerCase()}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={tx.status === 'completed' ? 'default' : 'secondary'} className="capitalize bg-opacity-20">
                                            {tx.status || 'Completed'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{format(new Date(tx.timestamp), 'MMM d, yyyy')}</TableCell>
                                    <TableCell className={`text-right font-medium ${amountColor}`}>
                                      {amountPrefix}{config.currency} {Number(tx.amount).toFixed(2)}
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
