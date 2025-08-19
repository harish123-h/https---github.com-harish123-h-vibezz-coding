'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized movie suggestions based on user preferences.
 *
 * The flow uses an LLM to suggest movies, considering the user's viewing history and preferences.
 * It includes a tool to validate if suggested movies match the specified preferences.
 *
 * @exports {
 *   generateMovieSuggestions: (input: GenerateMovieSuggestionsInput) => Promise<GenerateMovieSuggestionsOutput>;
 *   GenerateMovieSuggestionsInput: type; // Zod schema for input
 *   GenerateMovieSuggestionsOutput: type; // Zod schema for output
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoviePreferencesSchema = z.object({
  genres: z.array(z.string()).describe('Preferred movie genres (e.g., action, comedy, drama).'),
  actors: z.array(z.string()).describe('Favorite actors.'),
  directors: z.array(z.string()).describe('Favorite directors.'),
  languages: z.array(z.string()).describe('Preferred movie languages.'),
  themes: z.array(z.string()).describe('Preferred movie themes or topics.'),
});

const GenerateMovieSuggestionsInputSchema = z.object({
  viewingHistory: z.string().describe('Description of the user viewing history and preferences.'),
  moviePreferences: MoviePreferencesSchema.describe('User movie preferences.'),
  numberOfSuggestions: z.number().default(5).describe('Number of movie suggestions to generate.'),
});
export type GenerateMovieSuggestionsInput = z.infer<
  typeof GenerateMovieSuggestionsInputSchema
>;

const MovieSuggestionSchema = z.object({
  title: z.string().describe('The title of the movie.'),
  language: z.string().describe('The language of the movie.'),
  genre: z.string().describe('The genre of the movie.'),
  actors: z.array(z.string()).describe('The main actors in the movie.'),
  director: z.string().describe('The director of the movie.'),
  summary: z.string().describe('A brief summary of the movie.'),
  suitability: z
    .string()
    .optional()
    .describe(
      'Suitability of movie based on user preferences. Possible values: Excellent, Good, Fair, Poor'
    ),
});

const GenerateMovieSuggestionsOutputSchema = z.object({
  suggestions: z.array(MovieSuggestionSchema).describe('A list of movie suggestions.'),
});
export type GenerateMovieSuggestionsOutput = z.infer<
  typeof GenerateMovieSuggestionsOutputSchema
>;

// Define a tool to validate movie suitability against user preferences
const validateMovieSuitability = ai.defineTool(
  {
    name: 'validateMovieSuitability',
    description: 'Validates if a movie suggestion aligns with user preferences.',
    inputSchema: z.object({
      movie: MovieSuggestionSchema,
      preferences: MoviePreferencesSchema,
    }),
    outputSchema: z.string().describe(
      'Suitability of movie based on user preferences. Possible values: Excellent, Good, Fair, Poor'
    ),
  },
  async input => {
    const {
      movie: {
        genre,
        actors,
        language,
      },
      preferences: {
        genres,
        actors: preferredActors,
        languages,
      },
    } = input;

    let suitability = 'Poor';

    if (genres.includes(genre) && languages.includes(language)) {
      suitability = 'Fair';

      // Check for actor overlap
      const commonActors = actors.filter(actor => preferredActors.includes(actor));
      if (commonActors.length > 0) {
        suitability = 'Good';
        if (commonActors.length > 2) {
          suitability = 'Excellent';
        }
      }
    }
    return suitability;
  }
);

const suggestMoviesPrompt = ai.definePrompt({
  name: 'suggestMoviesPrompt',
  input: {schema: GenerateMovieSuggestionsInputSchema},
  output: {schema: GenerateMovieSuggestionsOutputSchema},
  tools: [validateMovieSuitability],
  prompt: `You are a movie expert.  Based on the user's viewing history and stated preferences, suggest {{{numberOfSuggestions}}} movies that they might enjoy.

  Viewing History and Preferences: {{{viewingHistory}}}

  Preferred Movie Genres: {{moviePreferences.genres}}
  Favorite Actors: {{moviePreferences.actors}}
  Favorite Directors: {{moviePreferences.directors}}
  Preferred Languages: {{moviePreferences.languages}}
  Preferred Themes: {{moviePreferences.themes}}

  For each movie, please include the title, language, genre, a list of the main actors, the director, and a brief summary.
  Also determine and set suitability of movie based on user preferences (possible values: Excellent, Good, Fair, Poor) by calling validateMovieSuitability tool.

  Ensure that the response is well-formatted and easy to read.
  `,
});

const generateMovieSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateMovieSuggestionsFlow',
    inputSchema: GenerateMovieSuggestionsInputSchema,
    outputSchema: GenerateMovieSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await suggestMoviesPrompt(input);
    return output!;
  }
);

export async function generateMovieSuggestions(
  input: GenerateMovieSuggestionsInput
): Promise<GenerateMovieSuggestionsOutput> {
  return generateMovieSuggestionsFlow(input);
}
