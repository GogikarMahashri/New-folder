import { Pill } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-6 px-4 md:px-6 bg-transparent">
      <div className="container mx-auto flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Pill className="h-8 w-8 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
            MediScan Assist
          </h1>
        </div>
      </div>
    </header>
  );
}
