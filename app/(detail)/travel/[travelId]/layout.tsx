import HeaderBackButton from "@/components/layout/header/header.back.button";
import { getCommonInfo } from "../../../service/travel/travel_detail/detail.api";
import Footer from "@/components/layout/footer/footer";
import { Metadata } from "next";

interface DetailLayoutProps {
  children: React.ReactNode;
  params: Promise<{ travelId: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ travelId: string }>;
}): Promise<Metadata> {
  const { travelId } = await params;
  const data = await getCommonInfo(travelId);

  return {
    title: data.response.body.items.item[0].title, // 루트 layout에 title.template이 있으면 조합됨
    description: data.response.body.items.item[0].overview ?? undefined,
    openGraph: {
      title: data.response.body.items.item[0].title,
      description: data.response.body.items.item[0].overview ?? undefined,
      images: data.response.body.items.item[0].firstimage
        ? [{ url: data.response.body.items.item[0].firstimage }]
        : undefined,
    },
  };
}

export default async function DetailLayout({
  children,
  params,
}: DetailLayoutProps) {
  const { travelId } = await params;

  const data = await getCommonInfo(travelId);

  return (
    <div className="detail-shell flex min-h-screen w-full flex-col">
      <HeaderBackButton data={data} />
      <main className="flex w-full flex-1 justify-center">{children}</main>
      <Footer />
    </div>
  );
}
