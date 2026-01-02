import EpisodesList from './components/EpisodesList';

export default function HomePage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Rick and Morty Episodes</h1>
      <EpisodesList />
    </main>
  );
}