# **App Name**: MediScan Assist

## Core Features:

- Patient Profile Management: Allows storage and viewing of patient profiles including medical history and prescriptions. Utilizes a Cloud SQL database to store the medical information
- Doctor Dashboard: Provides doctors with a dashboard to view and manage patient information.
- QR Code Scanning: Enables scanning of QR codes to access dosage details and schedules.
- Dosage Detail Retrieval: Presents medication dosage details and schedules upon successful QR code scan.
- Medication Scheduler: Sends timely reminders to patients for medication intake, which get stored in the database.
- Color-Coded Medication Identification: Implements a color-coding system (morning, afternoon, night doses) for easy medication identification.
- Automated Data Synchronization: Automatically updates patient and doctor dashboards with scanned information to keep information synced using the Cloud SQL database.

## Style Guidelines:

- Primary color: Light blue (#B2EBF2) to evoke trust and tranquility.
- Background color: Very light blue (#E0F7FA) to provide a calm backdrop.
- Accent color: Soft green (#CCEBD5) to signify health and well-being.
- Body and headline font: 'PT Sans' sans-serif for clarity and modern feel.
- Use clear and simple icons to aid elderly and uneducated users.
- Design slides and dashboards with a clean, intuitive layout focusing on usability for all users.
- Implement subtle animations to guide users through navigation and provide feedback on actions.