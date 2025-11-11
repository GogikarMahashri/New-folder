'use client';

import * as React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Header from '@/components/header';
import { PatientProfile } from '@/components/patient-profile';
import { DoctorDashboard } from '@/components/doctor-dashboard';
import { QrScanner } from '@/components/qr-scanner';
import { MedicationScheduler } from '@/components/medication-scheduler';
import { ColorCoding } from '@/components/color-coding';

export default function Home() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 bg-background -z-10"></div>
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <Carousel setApi={setApi} className="w-full max-w-6xl">
            <CarouselContent>
              <CarouselItem>
                <PatientProfile />
              </CarouselItem>
              <CarouselItem>
                <DoctorDashboard />
              </CarouselItem>
              <CarouselItem>
                <QrScanner />
              </CarouselItem>
              <CarouselItem>
                <MedicationScheduler />
              </CarouselItem>
              <CarouselItem>
                <ColorCoding />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex ml-12" />
            <CarouselNext className="hidden md:flex mr-12" />
          </Carousel>
          <div className="py-4 text-center text-sm text-muted-foreground">
              <div className="flex gap-2 justify-center">
                  {Array.from({ length: count }).map((_, i) => (
                      <button
                          key={i}
                          onClick={() => api?.scrollTo(i)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${current === i + 1 ? 'bg-primary scale-125' : 'bg-primary/30'}`}
                          aria-label={`Go to slide ${i + 1}`}
                      />
                  ))}
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}
