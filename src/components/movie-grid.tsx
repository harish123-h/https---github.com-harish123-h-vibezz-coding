import MovieCard from './movie-card';
import MovieCardSkeleton from './movie-card-skeleton';
import type { GenerateMovieSuggestionsOutput } from '@/ai/flows/generate-movie-suggestions';

interface MovieGridProps {
  movies: GenerateMovieSuggestionsOutput['suggestions'];
  isLoading: boolean;
}

export default function MovieGrid({ movies, isLoading }: MovieGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {Array.from({ length: 9 }).map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
        <div className="text-center py-20 bg-card rounded-lg">
            <h3 className="text-xl font-semibold">No Suggestions Found</h3>
            <p className="text-muted-foreground mt-2">Could not generate movie suggestions at this time. Please try again later.</p>
        </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {movies.map((movie, index) => (
        <MovieCard key={`${movie.title}-${index}`} movie={movie} />
      ))}
    </div>
  );
}
