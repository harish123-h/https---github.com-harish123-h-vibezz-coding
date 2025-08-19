"use client";

import { useState, useEffect, useTransition } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Baby, Users } from 'lucide-react';
import { getMovieSuggestions } from '@/app/actions';
import type { GenerateMovieSuggestionsOutput } from '@/ai/flows/generate-movie-suggestions';
import MovieGrid from './movie-grid';

type Category = 'trending' | 'kids' | 'teens';

export default function MovieSuggester() {
  const [activeTab, setActiveTab] = useState<Category>('trending');
  const [suggestions, setSuggestions] = useState<GenerateMovieSuggestionsOutput['suggestions']>([]);
  const [isPending, startTransition] = useTransition();

  const fetchSuggestions = (category: Category) => {
    startTransition(async () => {
      const result = await getMovieSuggestions(category);
      setSuggestions(result.suggestions);
    });
  };

  useEffect(() => {
    fetchSuggestions('trending');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTabChange = (value: string) => {
    const category = value as Category;
    setActiveTab(category);
    setSuggestions([]);
    fetchSuggestions(category);
  };

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-3 md:w-fit mx-auto">
        <TabsTrigger value="trending">
          <TrendingUp className="mr-2 h-4 w-4" /> Trending
        </TabsTrigger>
        <TabsTrigger value="kids">
          <Baby className="mr-2 h-4 w-4" /> For Kids
        </TabsTrigger>
        <TabsTrigger value="teens">
          <Users className="mr-2 h-4 w-4" /> For Teens
        </TabsTrigger>
      </TabsList>
      <TabsContent value="trending" className="mt-6">
        <MovieGrid movies={suggestions} isLoading={isPending || suggestions.length === 0} />
      </TabsContent>
      <TabsContent value="kids" className="mt-6">
        <MovieGrid movies={suggestions} isLoading={isPending || suggestions.length === 0} />
      </TabsContent>
      <TabsContent value="teens" className="mt-6">
        <MovieGrid movies={suggestions} isLoading={isPending || suggestions.length === 0} />
      </TabsContent>
    </Tabs>
  );
}
