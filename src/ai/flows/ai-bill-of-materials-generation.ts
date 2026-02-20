'use server';
/**
 * @fileOverview This file implements a Genkit flow to analyze a project plan
 * and generate a preliminary bill of materials and estimated effort.
 *
 * - generateBillOfMaterials - A function that initiates the bill of materials generation process.
 * - ProjectPlanInput - The input type for the generateBillOfMaterials function.
 * - BillOfMaterialsOutput - The return type for the generateBillOfMaterials function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProjectPlanInputSchema = z.object({
  projectPlanDataUri: z
    .string()
    .describe(
      "A project plan (e.g., blueprint image) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  projectDescription: z
    .string()
    .optional()
    .describe(
      'An optional text description providing context or specific details about the project plan.'
    ),
});
export type ProjectPlanInput = z.infer<typeof ProjectPlanInputSchema>;

const BillOfMaterialsOutputSchema = z.object({
  billOfMaterials: z
    .array(
      z.object({
        item: z.string().describe('The name of the material or component.'),
        quantity: z.number().describe('The estimated quantity needed.'),
        unit: z.string().describe('The unit of measurement (e.g., "feet", "pieces", "rolls").'),
      })
    )
    .describe('A detailed list of estimated materials and components.'),
  estimatedEffortHours: z
    .number()
    .describe('The estimated labor hours required for the project.'),
  notes: z
    .string()
    .optional()
    .describe('Any additional notes or assumptions made during the analysis.'),
});
export type BillOfMaterialsOutput = z.infer<typeof BillOfMaterialsOutputSchema>;

export async function generateBillOfMaterials(
  input: ProjectPlanInput
): Promise<BillOfMaterialsOutput> {
  return aiBillOfMaterialsGenerationFlow(input);
}

const aiBillOfMaterialsGenerationPrompt = ai.definePrompt({
  name: 'aiBillOfMaterialsGenerationPrompt',
  input: { schema: ProjectPlanInputSchema },
  output: { schema: BillOfMaterialsOutputSchema },
  prompt: `You are an expert electrical estimator for PowerBid™. Your task is to analyze a provided project plan and description to generate a preliminary bill of materials and estimated labor effort.

Carefully review the project plan and any additional description to identify all necessary electrical components, wiring, fixtures, and tools. Then, estimate the quantities for each item and the total labor hours required to complete the project based on industry standards.

Project Description: {{{projectDescription}}}
Project Plan: {{media url=projectPlanDataUri}}

Provide the output in a structured JSON format as described by the output schema, ensuring all fields are populated accurately.`,
});

const aiBillOfMaterialsGenerationFlow = ai.defineFlow(
  {
    name: 'aiBillOfMaterialsGenerationFlow',
    inputSchema: ProjectPlanInputSchema,
    outputSchema: BillOfMaterialsOutputSchema,
  },
  async (input) => {
    const { output } = await aiBillOfMaterialsGenerationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate bill of materials.');
    }
    return output;
  }
);
