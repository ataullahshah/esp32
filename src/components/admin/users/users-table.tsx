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
import { users as initialUsers, config } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import type { User } from '@/lib/types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

function AddUserDialog({ onAddUser }: { onAddUser: (user: User) => void }) {
    const [open, setOpen] = React.useState(false);
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [phone, setPhone] = React.useState('');
    const [cardId, setCardId] = React.useState('');
    const [balance, setBalance] = React.useState('0');
    const { toast } = useToast();

    const handleAddUser = () => {
        if (!name || !email || !cardId) {
            toast({ variant: 'destructive', title: 'Error', description: 'Name, Email, and Card ID are required.' });
            return;
        }

        const newUser: User = {
            card_id: cardId,
            name,
            email,
            phone,
            balance: parseFloat(balance),
            status: 'active',
            role: 'member',
        };
        
        onAddUser(newUser);
        toast({ title: 'Success', description: 'User added successfully.' });
        
        // Reset form and close dialog
        setName('');
        setEmail('');
        setPhone('');
        setCardId('');
        setBalance('0');
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add User
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogDescription>
                        Fill in the details to create a new user account.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="phone" className="text-right">Phone</Label>
                        <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="cardId" className="text-right">Card ID</Label>
                        <Input id="cardId" placeholder="e.g., A1B2C3D4" value={cardId} onChange={(e) => setCardId(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="balance" className="text-right">Initial Balance</Label>
                        <Input id="balance" type="number" value={balance} onChange={(e) => setBalance(e.target.value)} className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleAddUser}>Save User</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}


export function UsersTable() {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [users, setUsers] = React.useState<User[]>(initialUsers);
    const { toast } = useToast();
    
    const handleAddUser = (newUser: User) => {
        setUsers(prev => [newUser, ...prev]);
    };

    const handleUpdateUser = (updatedUser: User) => {
        setUsers(prev => prev.map(u => u.card_id === updatedUser.card_id ? updatedUser : u));
    };

    const toggleUserStatus = (userId: string) => {
        setUsers(prev =>
            prev.map(u =>
                u.card_id === userId
                    ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
                    : u
            )
        );
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.card_id?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>All Users</CardTitle>
                    <div className="flex items-center gap-2">
                        <Input 
                            placeholder="Search by name, email, or card ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full max-w-sm"
                        />
                        <AddUserDialog onAddUser={handleAddUser} />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Card ID</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Wallet Balance</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredUsers.map((user) => (
                            <TableRow key={user.card_id}>
                                <TableCell>
                                    <div className="flex items-center">
                                        <Avatar className="h-9 w-9">
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="ml-4 space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.name}</p>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {user.card_id ? (
                                        <div className="flex items-center font-mono text-sm">
                                            <CreditCard className="mr-2 h-4 w-4 text-muted-foreground" />
                                            {user.card_id}
                                        </div>

                                    ) : (
                                        <span className="text-sm text-muted-foreground">N/A</span>
                                    )}
                                </TableCell>
                                <TableCell>{user.phone}</TableCell>
                                <TableCell>
                                    <Badge variant={user.status === 'active' ? 'secondary' : 'destructive'}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{config.currency} {user.balance.toFixed(2)}</TableCell>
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
                                            <DropdownMenuItem onClick={() => toast({ title: "Details", description: `Viewing details for ${user.name}`})}>View Details</DropdownMenuItem>
                                            
                                            <EditBalanceDialog user={user} onUpdate={handleUpdateUser} />
                                            
                                            <DropdownMenuItem
                                                className="text-red-500"
                                                onClick={() => toggleUserStatus(user.card_id)}
                                            >
                                                {user.status === 'active' ? 'Disable Account' : 'Enable Account'}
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

function EditBalanceDialog({ user, onUpdate }: { user: User; onUpdate: (user: User) => void }) {
    const [open, setOpen] = React.useState(false);
    const [balance, setBalance] = React.useState(user.balance.toString());
    const { toast } = useToast();

    const handleSave = () => {
        const newBalance = parseFloat(balance);
        if (isNaN(newBalance)) {
            toast({ variant: 'destructive', title: 'Invalid amount' });
            return;
        }
        onUpdate({ ...user, balance: newBalance });
        toast({ title: 'Success', description: `Balance for ${user.name} updated.` });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Balance</DropdownMenuItem>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Balance for {user.name}</DialogTitle>
                    <DialogDescription>
                        Set a new wallet balance for this user.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="balance" className="text-right">
                            Balance ({config.currency})
                        </Label>
                        <Input
                            id="balance"
                            type="number"
                            value={balance}
                            onChange={(e) => setBalance(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
