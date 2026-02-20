import { BookingCalendar } from "@/app/components/booking-calendar";

export default function BookingsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-2 mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Book a Consultation</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Select an available date and time to schedule a call with one of our experts. This is a demo and will not create a real appointment.</p>
      </div>
      <BookingCalendar />
    </div>
  );
}
