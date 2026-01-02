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
import { terminals } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Terminal as TerminalIcon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';

export function TerminalsTable() {
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredTerminals = terminals.filter(terminal =>
        terminal.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        terminal.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>All Terminals</CardTitle>
                    <div className='flex items-center gap-2'>
                        <Input 
                            placeholder="Search by ID or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full max-w-sm"
                        />
                         <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Terminal
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Terminal ID</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Fixed Amount</TableHead>
                            <TableHead>Administrator</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredTerminals.map((terminal) => (
                            <TableRow key={terminal.id}>
                                <TableCell>
                                    <div className="flex items-center font-mono">
                                        <TerminalIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                                        {terminal.id}
                                    </div>
                                </TableCell>
                                <TableCell>{terminal.location}</TableCell>
                                <TableCell>
                                    <Badge variant={terminal.status === 'active' ? 'secondary' : 'destructive'}>
                                        {terminal.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {terminal.fixedAmount ? `$${terminal.fixedAmount.toFixed(2)}` : 'Dynamic'}
                                </TableCell>
                                <TableCell>{terminal.administrator}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Open menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>Edit Location</DropdownMenuItem>
                                            <DropdownMenuItem>Set Fixed Amount</DropdownMenuItem>
                                            <DropdownMenuItem className="text-red-500">
                                                {terminal.status === 'active' ? 'Disable Terminal' : 'Enable Terminal'}
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
