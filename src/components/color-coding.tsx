import { Sunrise, Sun, Moon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ColorCoding() {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <h2 className="text-3xl font-bold font-headline text-center">Easy Medication Identification</h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto">
        Your medications are color-coded to help you take the right dose at the right time. Just match the color on the pill box to the time of day.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-lg bg-morning border-morning-foreground/20">
          <CardHeader className="flex-row items-center gap-4">
            <Sunrise className="h-8 w-8 text-morning-foreground" />
            <CardTitle className="text-2xl font-headline text-morning-foreground">Morning</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-morning-foreground">
              Medications with a yellow label are for your morning dose.
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-lg bg-afternoon border-afternoon-foreground/20">
          <CardHeader className="flex-row items-center gap-4">
            <Sun className="h-8 w-8 text-afternoon-foreground" />
            <CardTitle className="text-2xl font-headline text-afternoon-foreground">Afternoon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-afternoon-foreground">
              Medications with a blue label are for your afternoon dose.
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-lg bg-night border-night-foreground/20">
          <CardHeader className="flex-row items-center gap-4">
            <Moon className="h-8 w-8 text-night-foreground" />
            <CardTitle className="text-2xl font-headline text-night-foreground">Night</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-night-foreground">
              Medications with a purple label are for your night dose.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
