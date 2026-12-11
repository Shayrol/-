import HeaderBackButton from "@/components/layout/header/header.back.button";
import { getCommonInfo } from "../../../service/travel/travel_detail/detail.api";
import Footer from "@/components/layout/footer/footer";

interface DetailLayoutProps {
  children: React.ReactNode;
  params: Promise<{ travelId: string }>;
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
