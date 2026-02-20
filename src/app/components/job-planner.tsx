"use client"

import { useState } from "react"
import {
  suggestJobPlanAndSchedule,
  JobPlanAndScheduleInput,
  JobPlanAndScheduleOutput,
} from "@/ai/flows/ai-job-plan-and-schedule-suggestion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useToast } from "@/hooks/use-toast"
import { Loader, Bot, AlertTriangle, Lightbulb, ListChecks, Clock, ArrowRight } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const formSchema = z.object({
  projectDescription: z.string().min(10, "Please provide a more detailed description."),
  projectType: z.enum(["residential", "commercial", "industrial"]),
  estimatedProjectDurationDays: z.coerce.number().optional(),
  teamSize: z.coerce.number().optional(),
  constraints: z.string().optional(),
})

export function JobPlanner() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<JobPlanAndScheduleOutput | null>(null)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectDescription: "",
      projectType: "residential",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setError(null)
    setResult(null)
    try {
      const input: JobPlanAndScheduleInput = {
        ...values,
      }
      const aiResult = await suggestJobPlanAndSchedule(input)
      setResult(aiResult)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred."
      setError(errorMessage)
      toast({
        title: "AI Analysis Failed",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
          <CardDescription>Provide details about the job to get an AI-optimized plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Full electrical wiring for a new 2-story house..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a project type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="residential">Residential</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="teamSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Team Size</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 4" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="estimatedProjectDurationDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Est. Duration (Days)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 14" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
                 {isLoading ? (
                    <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Generating Plan...
                    </>
                ) : (
                    <>
                    <Bot className="mr-2 h-4 w-4" />
                    Generate Job Plan
                    </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold font-headline">AI-Suggested Plan</h3>
        {error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        
        {!result && !isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full">
                <ListChecks className="w-16 h-16 text-muted-foreground mb-4" />
                <h4 className="text-xl font-semibold">Your job plan will appear here</h4>
                <p className="text-muted-foreground mt-2">Fill out the project details and let our AI create an optimized workflow for you.</p>
            </div>
        )}

        {isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full">
                <Loader className="w-16 h-16 text-accent animate-spin mb-4" />
                <h4 className="text-xl font-semibold">Analyzing your project...</h4>
                <p className="text-muted-foreground mt-2">Our AI is crafting the perfect plan. This may take a moment.</p>
            </div>
        )}

        {result && (
            <div className="space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Optimized Work Plan</CardTitle>
                        <CardDescription>{result.scheduleSummary}</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {result.optimizedPlan.map((step, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-4 text-left">
                                        <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/20 text-primary-foreground font-bold">{index + 1}</span>
                                        <span className="font-semibold">{step.step}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pl-12 space-y-2">
                                    <p>{step.description}</p>
                                    <div className="flex items-center text-sm text-muted-foreground gap-4">
                                        <div className="flex items-center gap-1"><Clock className="w-4 h-4"/><span>{step.estimatedHours} hours</span></div>
                                        {step.prerequisites && step.prerequisites.length > 0 && (
                                            <div className="flex items-center gap-1"><ArrowRight className="w-4 h-4"/><span>Prerequisites: {step.prerequisites.join(', ')}</span></div>
                                        )}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                    </CardContent>
                </Card>
                {result.expertTips && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" />Expert Tips</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 list-disc pl-5">
                                {result.expertTips.map((tip, index) => (
                                    <li key={index} className="text-muted-foreground">{tip}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </section>
        )}
            </div>
        )}
      </div>
    </div>
  )
}
