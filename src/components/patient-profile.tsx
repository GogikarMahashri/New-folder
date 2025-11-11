import Image from 'next/image';
import { User, FileText, Pill } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { patientData } from '@/lib/data';

export function PatientProfile() {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <Card className="overflow-hidden shadow-lg border-primary/20">
        <CardHeader className="flex flex-row items-center gap-4 bg-primary/10">
          <Avatar className="h-16 w-16 border-2 border-primary">
            <AvatarImage src={patientData.avatarUrl} alt={patientData.name} />
            <AvatarFallback>{patientData.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl font-headline">{patientData.name}</CardTitle>
            <p className="text-muted-foreground">Age: {patientData.age}</p>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <FileText className="h-5 w-5 text-primary" />
              Medical History
            </h3>
            <Accordion type="single" collapsible className="w-full">
              {patientData.medicalHistory.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>{item.condition}</AccordionTrigger>
                  <AccordionContent>
                    Diagnosed in {item.diagnosed}.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Pill className="h-5 w-5 text-primary" />
              Current Prescriptions
            </h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medication</TableHead>
                    <TableHead>Dosage</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patientData.prescriptions.map((p, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{p.medication}</TableCell>
                      <TableCell>{p.dosage}</TableCell>
                      <TableCell>{p.frequency}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          p.color === 'morning' ? 'bg-morning text-morning-foreground border-transparent' :
                          p.color === 'afternoon' ? 'bg-afternoon text-afternoon-foreground border-transparent' :
                          'bg-night text-night-foreground border-transparent'
                        }>
                          {p.color.charAt(0).toUpperCase() + p.color.slice(1)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
