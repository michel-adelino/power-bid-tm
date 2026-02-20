"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, CheckCircle, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM"];
const bookedSlots: Record<string, string[]> = {
  // Add some pre-booked slots for demo
  [format(new Date().setDate(new Date().getDate() + 2), 'yyyy-MM-dd')]: ["10:00 AM", "02:00 PM"],
  [format(new Date().setDate(new Date().getDate() + 5), 'yyyy-MM-dd')]: ["09:00 AM"],
};


export function BookingCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isAlertOpen, setIsAlertOpen] = useState(false)
  const { toast } = useToast()

  const handleBookClick = (time: string) => {
    setSelectedTime(time)
    setIsAlertOpen(true)
  }

  const confirmBooking = () => {
    toast({
      title: "Booking Confirmed!",
      description: `Your consultation is scheduled for ${format(date as Date, "PPP")} at ${selectedTime}.`,
      action: <div className="p-2 rounded-full bg-green-500"><CheckCircle className="text-white" /></div>
    })
    setIsAlertOpen(false)
    setSelectedTime(null)
  }

  const isTimeBooked = (time: string) => {
    if (!date) return false;
    const dateString = format(date, 'yyyy-MM-dd');
    return bookedSlots[dateString]?.includes(time);
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div>
           <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="p-0"
            classNames={{
              root: "border-r",
              months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 p-3",
              month: "space-y-4",
              caption: "flex justify-center pt-1 relative items-center",
              caption_label: "text-sm font-medium",
              nav: "space-x-1 flex items-center",
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent/50 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
              day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
              day_selected: "bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            }}
            disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
          />
        </div>
        <div className="p-6">
          <CardHeader className="p-0 mb-4">
            <CardTitle>Available Times</CardTitle>
            <p className="text-muted-foreground">{date ? format(date, "PPP") : <span>Pick a date</span>}</p>
          </CardHeader>
          <CardContent className="p-0">
            {date ? (
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map(time => (
                  <Button 
                    key={time}
                    variant={isTimeBooked(time) ? "outline" : "default"}
                    disabled={isTimeBooked(time)}
                    onClick={() => handleBookClick(time)}
                    className={isTimeBooked(time) ? "cursor-not-allowed bg-muted text-muted-foreground line-through" : "bg-accent/80 text-accent-foreground hover:bg-accent"}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Select a date to see available time slots.</p>
            )}
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="inline-flex items-center gap-2 mt-8 text-sm text-muted-foreground cursor-pointer">
                    SMS reminders powered by <Zap className="w-4 h-4 text-yellow-500" /> Twilio
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>SMS functionality is mocked for this demo.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

          </CardContent>
        </div>
      </div>

       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Booking</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to book a consultation for <span className="font-semibold">{format(date as Date, "PPP")}</span> at <span className="font-semibold">{selectedTime}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmBooking} className="bg-accent hover:bg-accent/90 text-accent-foreground">Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}
