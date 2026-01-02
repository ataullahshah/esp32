import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CreditCard, Users, Zap } from 'lucide-react';
import { UetPeshawarLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { config } from '@/lib/data';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <UetPeshawarLogo className="h-10 w-10 text-primary" />
          <span className="text-xl font-bold tracking-tight">{config.system_name}</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="mb-2 text-primary font-semibold tracking-wide">
              UET Peshawar - Dept. of Mechatronics Engineering
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline">
              A Campus <span className="text-primary">Digital Wallet</span> Ecosystem
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Seamlessly integrate ESP32-based smart terminals with a cloud wallet system for a modern, cashless campus experience.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/login">
                  Access Your Wallet <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </section>

        <section className="bg-white dark:bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-headline">Card Tap Payments</h3>
                <p className="text-muted-foreground">
                  Utilize our ESP32 terminals for quick and secure RFID/NFC card payments.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-headline">Real-Time Transactions</h3>
                <p className="text-muted-foreground">
                  Experience instant payment confirmations and balance updates with our cloud backend.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-headline">Peer-to-Peer Payments</h3>
                <p className="text-muted-foreground">
                  Easily send and receive money from other users within the SmartPay ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} UET Peshawar, Mechatronics Dept. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
