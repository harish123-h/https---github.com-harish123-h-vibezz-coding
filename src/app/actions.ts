'use server';

import {
  generateMovieSuggestions,
  type GenerateMovieSuggestionsInput,
  type GenerateMovieSuggestionsOutput,
} from '@/ai/flows/generate-movie-suggestions';

type Category = 'trending' | 'kids' | 'teens';

export async function getMovieSuggestions(
  category: Category
): Promise<GenerateMovieSuggestionsOutput> {
  let input: GenerateMovieSuggestionsInput;

  switch (category) {
    case 'trending':
      input = {
        viewingHistory:
          'The user wants to see movies that are currently popular, critically acclaimed, and trending.',
        moviePreferences: {
          genres: ['Action', 'Sci-Fi', 'Drama', 'Thriller', 'Comedy'],
          actors: [],
          directors: [],
          languages: ['English'],
          themes: ['popular', 'award-winning', 'box-office hit'],
        },
        numberOfSuggestions: 9,
      };
      break;
    case 'kids':
      input = {
        viewingHistory:
          'The user is looking for movies suitable for young children.',
        moviePreferences: {
          genres: ['Animation', 'Family', 'Adventure', 'Comedy'],
          actors: [],
          directors: [],
          languages: ['English'],
          themes: ['family-friendly', 'magic', 'animals', 'friendship'],
        },
        numberOfSuggestions: 9,
      };
      break;
    case 'teens':
      input = {
        viewingHistory:
          'The user is looking for movies suitable for teenagers.',
        moviePreferences: {
          genres: ['Comedy', 'Action', 'Adventure', 'Sci-Fi', 'Romance'],
          actors: [],
          directors: [],
          languages: ['English'],
          themes: ['coming-of-age', 'high school', 'young adult', 'superhero'],
        },
        numberOfSuggestions: 9,
      };
      break;
    default:
      throw new Error('Invalid category');
  }

  try {
    const result = await generateMovieSuggestions(input);
    return result;
  } catch (error) {
    console.error('Error generating movie suggestions:', error);
    return { suggestions: [] };
  }
}
