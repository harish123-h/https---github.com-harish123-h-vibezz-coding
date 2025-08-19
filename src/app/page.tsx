import MovieSuggester from '@/components/movie-suggester';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tight">
          CineSelect
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover your next favorite film. Our AI curates personalized movie suggestions across genres and languages, just for you.
        </p>
      </header>
      <MovieSuggester />
    </main>
  );
}
