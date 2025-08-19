import Image from 'next/image';
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { GenerateMovieSuggestionsOutput } from '@/ai/flows/generate-movie-suggestions';

type Movie = GenerateMovieSuggestionsOutput['suggestions'][0];

interface MovieCardProps {
  movie: Movie;
}

const SuitabilityBadge = ({ suitability }: { suitability?: string }) => {
  if (!suitability) return null;

  switch (suitability.toLowerCase()) {
    case 'excellent':
      return <Badge className="bg-accent text-accent-foreground hover:bg-accent/80 whitespace-nowrap"><Star className="mr-1 h-3 w-3" /> Excellent</Badge>;
    case 'good':
      return <Badge variant="secondary" className="whitespace-nowrap">Good</Badge>;
    case 'fair':
        return <Badge variant="outline" className="whitespace-nowrap">Fair</Badge>;
    case 'poor':
      return <Badge variant="destructive" className="whitespace-nowrap">Poor</Badge>;
  }

  return <Badge variant="outline">{suitability}</Badge>;
};


export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <Image
          src={`https://placehold.co/400x600.png`}
          alt={`Poster for ${movie.title}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint="movie poster"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-2 gap-2">
            <CardTitle className="font-headline text-xl leading-tight">{movie.title}</CardTitle>
            <SuitabilityBadge suitability={movie.suitability} />
        </div>
        <Badge variant="outline" className="mb-3 self-start">{movie.genre}</Badge>
        <CardDescription className="line-clamp-4 text-base mb-4 flex-grow">{movie.summary}</CardDescription>
        <div className="space-y-1 text-sm">
            <p className="font-semibold">Actors: <span className="font-normal text-muted-foreground">{movie.actors.join(', ')}</span></p>
            <p className="font-semibold">Director: <span className="font-normal text-muted-foreground">{movie.director}</span></p>
        </div>
      </div>
    </Card>
  );
}
