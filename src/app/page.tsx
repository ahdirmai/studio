import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center text-center text-white p-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-shadow-lg"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          Code Quest RPG
        </h1>
        <p className="font-body text-lg md:text-xl max-w-2xl mb-8 text-neutral-200"
          style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
          An Interactive Adventure to Master Basic Programming.
        </p>
        <Button asChild size="lg" className="font-bold text-lg">
          <Link href="/quest">
            Start Your Quest
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
