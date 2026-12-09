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
    <>
      <HeaderBackButton data={data} />
      <main className="w-full flex justify-center">{children}</main>
      <Footer />
    </>
  );
}
