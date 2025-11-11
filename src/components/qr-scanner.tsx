'use client';
import { useState } from 'react';
import { QrCode, Pill, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";

export function QrScanner() {
  const [scanned, setScanned] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  const handleScan = () => {
    setIsScanning(true);
    setScanned(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanned(true);
      toast({
        title: "Scan Successful",
        description: "Medication details have been updated.",
        className: "bg-accent text-accent-foreground border-accent",
      });
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 md:p-6 flex flex-col items-center justify-center space-y-6">
      <h2 className="text-3xl font-bold font-headline text-center">Scan Medication</h2>
      <Card className="w-full shadow-lg">
        <CardContent className="p-6 flex flex-col items-center justify-center space-y-4">
          <div className="relative w-48 h-48 flex items-center justify-center rounded-lg overflow-hidden bg-secondary/30">
            <QrCode className={`w-32 h-32 text-primary/50 transition-opacity ${isScanning ? 'opacity-20' : ''}`} />
            {isScanning && 
                <div className="absolute top-0 left-0 right-0 h-full">
                    <div className="w-full h-1 bg-primary/70 shadow-[0_0_10px_theme(colors.primary)] animate-scan"></div>
                </div>
            }
          </div>
          <p className="text-muted-foreground text-center">
            Point your camera at the QR code on the medication package.
          </p>
          <Button onClick={handleScan} size="lg" disabled={isScanning}>
            {isScanning ? (
                <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Scanning...
                </>
            ) : (
                <>
                <QrCode className="mr-2 h-5 w-5" />
                Simulate Scan
                </>
            )}
          </Button>
        </CardContent>
      </Card>
      
      {scanned && (
        <Card className="w-full shadow-lg animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="text-primary"/>
              Lisinopril
            </CardTitle>
            <CardDescription>Dosage Details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span>
                <strong>Dosage:</strong> 10mg
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span>
                <strong>Schedule:</strong> Once daily in the morning
              </span>
            </div>
            <div className="pt-2">
                <p className="text-sm text-center text-muted-foreground">This information has been updated in your profile and your doctor's dashboard.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
