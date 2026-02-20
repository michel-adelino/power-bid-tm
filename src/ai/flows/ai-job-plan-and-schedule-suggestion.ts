'use server';
/**
 * @fileOverview An AI assistant that suggests an optimized work plan and schedule for electrical projects.
 *
 * - suggestJobPlanAndSchedule - A function that handles the job plan and schedule suggestion process.
 * - JobPlanAndScheduleInput - The input type for the suggestJobPlanAndSchedule function.
 * - JobPlanAndScheduleOutput - The return type for the suggestJobPlanAndSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobPlanAndScheduleInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the electrical project.'),
  projectType: z
    .enum(['residential', 'commercial', 'industrial'])
    .describe('The type of the project (residential, commercial, or industrial).'),
  estimatedProjectDurationDays: z
    .number()
    .optional()
    .describe('The estimated total duration of the project in days, if known.'),
  teamSize: z
    .number()
    .optional()
    .describe('The number of electricians available for the project.'),
  constraints: z
    .string()
    .optional()
    .describe('Any specific constraints or requirements for the project (e.g., deadlines, specific materials).'),
  previousJobsSummary: z
    .string()
    .optional()
    .describe('A summary of previous successful jobs that are similar to the current project, to inform planning.'),
});
export type JobPlanAndScheduleInput = z.infer<typeof JobPlanAndScheduleInputSchema>;

const JobPlanAndScheduleOutputSchema = z.object({
  optimizedPlan: z.array(
    z.object({
      step: z.string().describe('The name or title of the work step.'),
      description: z.string().describe('A detailed description of the tasks involved in this step.'),
      estimatedHours: z.number().describe('The estimated number of hours required to complete this step.'),
      prerequisites: z
        .array(z.string())
        .optional()
        .describe('A list of step names that must be completed before this step can begin.'),
    })
  ).describe('An optimized step-by-step work plan for the project.'),
  scheduleSummary: z
    .string()
    .describe('A high-level summary of the overall project schedule, including key milestones.'),
  expertTips: z
    .array(z.string())
    .optional()
    .describe('Time-saving options and advanced tips for experienced electricians.'),
});
export type JobPlanAndScheduleOutput = z.infer<typeof JobPlanAndScheduleOutputSchema>;

export async function suggestJobPlanAndSchedule(input: JobPlanAndScheduleInput):
  Promise<JobPlanAndScheduleOutput> {
  return jobPlanAndScheduleFlow(input);
}

const jobPlanAndSchedulePrompt = ai.definePrompt({
  name: 'jobPlanAndSchedulePrompt',
  input: {schema: JobPlanAndScheduleInputSchema},
  output: {schema: JobPlanAndScheduleOutputSchema},
  prompt: `You are an expert electrical project manager. Your goal is to create an optimized work plan and schedule for an electrical project.

Use the following project details to generate a detailed, step-by-step plan, a high-level schedule summary, and provide time-saving tips for expert electricians.

Project Description: {{{projectDescription}}}
Project Type: {{{projectType}}}
{{#if estimatedProjectDurationDays}}Estimated Project Duration: {{{estimatedProjectDurationDays}}} days
{{/if}}{{#if teamSize}}Team Size: {{{teamSize}}} electricians
{{/if}}{{#if constraints}}Constraints: {{{constraints}}}
{{/if}}{{#if previousJobsSummary}}Summary of Previous Similar Jobs: {{{previousJobsSummary}}}
{{/if}}

Generate an optimized work plan including step names, descriptions, estimated hours for each step, and any prerequisites. Also, provide a concise schedule summary and a list of expert time-saving tips.`,
});

const jobPlanAndScheduleFlow = ai.defineFlow(
  {
    name: 'jobPlanAndScheduleFlow',
    inputSchema: JobPlanAndScheduleInputSchema,
    outputSchema: JobPlanAndScheduleOutputSchema,
  },
  async (input) => {
    const {output} = await jobPlanAndSchedulePrompt(input);
    return output!;
  }
);
