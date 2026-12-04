import AiTravelHero from "./components/ai-travel-hero";
import AiTravelFeatures from "./components/ai-travel-features";
import PopularTravel from "./components/popular-travel";

export default function Home() {
  return (
    <main className="flex flex-col items-center w-full">
      <AiTravelHero />
      <AiTravelFeatures />
      <PopularTravel />
    </main>
  );
}
