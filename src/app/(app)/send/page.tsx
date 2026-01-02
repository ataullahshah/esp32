'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';

const sendMoneySchema = z.object({
  recipient: z.string().min(1, 'Recipient is required'),
  amount: z.coerce.number().positive('Amount must be positive'),
  note: z.string().optional(),
});

export default function SendMoneyPage() {
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<z.infer<typeof sendMoneySchema>>({
    resolver: zodResolver(sendMoneySchema),
    defaultValues: {
      recipient: '',
      amount: 0,
      note: '',
    },
  });

  function onSubmit(values: z.infer<typeof sendMoneySchema>) {
    if (!user) return;
    const recipientUser = users.find(
      (u) => u.card_id === values.recipient || u.email === values.recipient || u.phone === values.recipient
    );

    if (!recipientUser) {
      form.setError('recipient', {
        type: 'manual',
        message: 'User not found.',
      });
      return;
    }
    if (recipientUser.card_id === user.card_id) {
        form.setError('recipient', {
            type: 'manual',
            message: 'You cannot send money to yourself.',
        });
        return;
    }

    if (user.balance < values.amount) {
        form.setError('amount', {
            type: 'manual',
            message: 'Insufficient balance.',
        });
        return;
    }

    // In a real app, this would be a server action.
    console.log('Simulating transaction:', values);
    // Here you would typically update state or call an API
    // For now, we just show a success toast.
    
    toast({
      title: 'Success!',
      description: `Successfully sent PKR ${values.amount.toFixed(2)} to ${
        recipientUser.name
      }.`,
    });
    form.reset();
  }

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Send Money</CardTitle>
          <CardDescription>
            Quickly send money to another user in the ESP32 Smart Payment System network.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="recipient"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Recipient Card ID, Email, or Phone</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter user ID, email, or phone"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (PKR)</FormLabel>
                    <FormControl>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">PKR</span>
                            <Input type="number" placeholder="0.00" className="pl-12" {...field} />
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="note"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Note (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., for chai, photocopies, etc."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                Send Payment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
