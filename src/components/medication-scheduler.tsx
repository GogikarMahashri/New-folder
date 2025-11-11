import { Sunrise, Sun, Moon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { medicationSchedule } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const iconMap = {
  Sunrise: <Sunrise className="h-6 w-6 text-morning-foreground" />,
  Sun: <Sun className="h-6 w-6 text-afternoon-foreground" />,
  Moon: <Moon className="h-6 w-6 text-night-foreground" />,
};

export function MedicationScheduler() {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 space-y-6">
      <h2 className="text-3xl font-bold font-headline text-center">Today's Schedule</h2>
      <div className="space-y-4">
        {medicationSchedule.map((schedule, index) => (
          <Card key={index} className="shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4 bg-secondary/50">
              {iconMap[schedule.icon as keyof typeof iconMap]}
              <CardTitle className="text-xl font-headline">{schedule.time}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {schedule.meds.map((med, medIndex) => (
                <div key={medIndex} className="flex items-center justify-between p-3 rounded-lg bg-background hover:bg-secondary/30 transition-colors">
                  <div>
                    <p className="font-semibold">{med.name}</p>
                    <p className="text-sm text-muted-foreground">{med.dosage}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id={`med-${index}-${medIndex}`} defaultChecked={med.taken} />
                    <Label htmlFor={`med-${index}-${medIndex}`}>{med.taken ? 'Taken' : 'Mark as Taken'}</Label>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
