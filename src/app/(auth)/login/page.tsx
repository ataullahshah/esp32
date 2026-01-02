import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UetPeshawarLogo } from '@/components/icons';
import { User, Shield } from 'lucide-react';
import { config, admin } from '@/lib/data';

export default function LoginPage() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <UetPeshawarLogo className="mx-auto h-20 w-20 text-primary mb-4" />
        <h1 className="text-3xl font-bold tracking-tight text-center mb-2">{config.system_name}</h1>
        <p className="text-muted-foreground text-center mb-8">Mechatronics Engineering Department</p>
        
        <div className="grid md:grid-cols-2 gap-8 w-full">
            {/* Member Login Card */}
            <Card className="bg-white/30 dark:bg-black/30 backdrop-blur-lg border-white/20">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                        <User className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold pt-4">Student/Faculty Login</CardTitle>
                    <CardDescription>
                        Access your wallet and transaction history.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="member-email">Email</Label>
                        <Input
                        id="member-email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        defaultValue="ali@university.edu"
                        className="bg-white/50 dark:bg-black/50"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="member-password">Password</Label>
                        <Input id="member-password" type="password" required defaultValue="ali123" className="bg-white/50 dark:bg-black/50" />
                    </div>
                    <Button type="submit" className="w-full" asChild>
                        <Link href="/dashboard">Login as Member</Link>
                    </Button>
                    <div className="mt-4 text-center text-sm">
                        Don&apos;t have an account?{' '}
                        <Link href="#" className="underline">
                            Sign up
                        </Link>
                    </div>
                    </div>
                </CardContent>
            </Card>

            {/* Admin Login Card */}
            <Card className="bg-white/30 dark:bg-black/30 backdrop-blur-lg border-primary/20 shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                        <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold pt-4">Admin Login</CardTitle>
                    <CardDescription>
                        Manage users, terminals, and system settings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="admin-email">Email</Label>
                            <Input
                            id="admin-email"
                            type="email"
                            placeholder="admin@esp.com"
                            required
                            defaultValue={admin.Email}
                            className="bg-white/50 dark:bg-black/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="admin-password">Password</Label>
                            <Input id="admin-password" type="password" required defaultValue={admin.password} className="bg-white/50 dark:bg-black/50" />
                        </div>
                        <Button type="submit" className="w-full" variant="default" asChild>
                             <Link href="/admin?role=admin">Login as Admin</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
