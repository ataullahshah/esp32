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
import { terminals as initialTerminals, users } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Terminal as TerminalIcon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Terminal } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

function AddTerminalDialog({ onAddTerminal }: { onAddTerminal: (terminal: Terminal) => void }) {
    const [open, setOpen] = React.useState(false);
    const [location, setLocation] = React.useState('');
    const [fixedAmount, setFixedAmount] = React.useState('');
    const { toast } = useToast();

    const handleAdd = () => {
        if (!location) {
            toast({ variant: 'destructive', title: 'Error', description: 'Location is required.' });
            return;
        }

        const newTerminal: Terminal = {
            id: `term-${Math.floor(Math.random() * 1000)}`,
            location,
            status: 'active',
            fixedAmount: fixedAmount ? parseFloat(fixedAmount) : null,
            administrator: 'Admin User',
        };
        
        onAddTerminal(newTerminal);
        toast({ title: 'Success', description: 'Terminal added successfully.' });
        setLocation('');
        setFixedAmount('');
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Terminal
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Terminal</DialogTitle>
                    <DialogDescription>
                        Fill in the details for the new terminal. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="location" className="text-right">Location</Label>
                        <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="fixedAmount" className="text-right">Fixed Amount (PKR)</Label>
                        <Input id="fixedAmount" type="number" placeholder="Optional (e.g., 100)" value={fixedAmount} onChange={(e) => setFixedAmount(e.target.value)} className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleAdd}>Save Terminal</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export function TerminalsTable() {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [terminals, setTerminals] = React.useState<Terminal[]>(initialTerminals);

    const handleAddTerminal = (newTerminal: Terminal) => {
        setTerminals(prev => [...prev, newTerminal]);
    };

    const toggleTerminalStatus = (terminalId: string) => {
        setTerminals(prev =>
            prev.map(t =>
                t.id === terminalId
                    ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' }
                    : t
            )
        );
    };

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
                         <AddTerminalDialog onAddTerminal={handleAddTerminal} />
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
                                    {terminal.fixedAmount ? `PKR ${terminal.fixedAmount.toFixed(2)}` : 'Dynamic'}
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
                                            <DropdownMenuItem
                                                className="text-red-500"
                                                onClick={() => toggleTerminalStatus(terminal.id)}
                                            >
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
