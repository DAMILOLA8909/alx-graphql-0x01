'use client';

import { useQuery } from '@apollo/client/react';
import { GET_EPISODES } from '@/graphql/queries';

interface Episode {
  id: string;
  name: string;
  air_date: string;
  episode: string;
}

export default function EpisodesList() {
  const { loading, error, data } = useQuery(GET_EPISODES, {
    variables: { page: 1 },
  });

  if (loading) return <div className="p-8">Loading episodes...</div>;
  if (error) return <div className="p-8 text-red-500">Error: {error.message}</div>;

  const episodes = data?.episodes?.results || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {episodes.map((episode: Episode) => (
        <div key={episode.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold mb-2">{episode.name}</h2>
          <p className="text-gray-600 mb-1">Episode: {episode.episode}</p>
          <p className="text-gray-500">Air Date: {episode.air_date}</p>
        </div>
      ))}
    </div>
  );
}