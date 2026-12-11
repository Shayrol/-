// 여행 검색 페이지

import TravelSearch from "./components/travel_search/TravelSearch";
import TravelList from "./components/travel_list/TravelList";

interface TravelPageProps {
  searchParams: Promise<{
    region?: string;
    sigungu?: string;
    category?: string;
    keyword?: string;
    page?: string;
  }>;
}

export default async function TravelPage({ searchParams }: TravelPageProps) {
  const resolvedParams = await searchParams;

  return (
    <div className="mx-auto w-full max-w-[var(--travel-container)] px-[var(--travel-gutter)] pt-6 pb-16 sm:pt-8 sm:pb-24">
      <TravelSearch />

      <TravelList searchParams={resolvedParams} />
    </div>
  );
}
