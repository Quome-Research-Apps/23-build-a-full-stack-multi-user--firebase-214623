'use server';

/**
 * @fileOverview This file defines a Genkit flow for identifying billable expenses from scanned receipts or bank statements.
 *
 * It includes:
 * - `findBillableExpenses`: An asynchronous function to initiate the expense identification process.
 * - `AIExpenseFinderInput`: The input type for the `findBillableExpenses` function, including document data URI.
 * - `AIExpenseFinderOutput`: The output type for the `findBillableExpenses` function, detailing identified expenses.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIExpenseFinderInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      'A scanned receipt or bank statement as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
  context: z.string().optional().describe('Additional context or details about the expenses.'),
});
export type AIExpenseFinderInput = z.infer<typeof AIExpenseFinderInputSchema>;

const AIExpenseFinderOutputSchema = z.object({
  expenses: z.array(
    z.object({
      description: z.string().describe('A description of the expense.'),
      amount: z.number().describe('The amount of the expense.'),
      isBillable: z.boolean().describe('Whether the expense is billable to the client.'),
      justification: z.string().describe('Explanation of why the expense is billable or not.'),
    })
  ).describe('A list of identified expenses from the document.'),
});
export type AIExpenseFinderOutput = z.infer<typeof AIExpenseFinderOutputSchema>;

export async function findBillableExpenses(input: AIExpenseFinderInput): Promise<AIExpenseFinderOutput> {
  return aiExpenseFinderFlow(input);
}

const aiExpenseFinderPrompt = ai.definePrompt({
  name: 'aiExpenseFinderPrompt',
  input: {schema: AIExpenseFinderInputSchema},
  output: {schema: AIExpenseFinderOutputSchema},
  prompt: `You are an expert legal accounting assistant. Your task is to analyze scanned receipts or bank statements and identify billable expenses.

Analyze the provided document and extract all potential expenses. For each expense, determine if it is billable to the client based on standard legal billing practices and the provided context.

Document: {{media url=documentDataUri}}
Context: {{{context}}}

Return a list of expenses, including a description, amount, billability status, and a justification for each expense.

Output should conform to the following schema:
${JSON.stringify(AIExpenseFinderOutputSchema)}`,
});

const aiExpenseFinderFlow = ai.defineFlow(
  {
    name: 'aiExpenseFinderFlow',
    inputSchema: AIExpenseFinderInputSchema,
    outputSchema: AIExpenseFinderOutputSchema,
  },
  async input => {
    const {output} = await aiExpenseFinderPrompt(input);
    return output!;
  }
);
