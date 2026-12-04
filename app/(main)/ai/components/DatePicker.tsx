// 날짜 선택 컴포넌트 사용 안함

//
//
// /
//
//

// "use client";

// import { useEffect, useState } from "react";
// import { CalendarDays, ArrowRight, ArrowDown } from "lucide-react";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";
// import type { DateRange } from "react-day-picker";

// interface Props {
//   startDate: string;
//   endDate: string;
//   onSelectDate: (startDate: string, endDate: string) => void;
//   isActive: boolean;
// }

// // YYYY-MM-DD 문자열을 로컬 Date로 변환
// const parseDate = (date: string): Date | undefined => {
//   if (!date) return undefined;

//   const [year, month, day] = date.split("-").map(Number);

//   return new Date(year, month - 1, day);
// };

// // Date를 YYYY-MM-DD 문자열로 변환
// const formatDateValue = (date: Date): string => {
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// };

// // 화면에 표시할 날짜
// const formatDateLabel = (date: string) => {
//   const parsed = parseDate(date);

//   if (!parsed) return "날짜 선택";

//   return new Intl.DateTimeFormat("ko-KR", {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//     weekday: "short",
//   }).format(parsed);
// };

// export default function DatePicker({
//   startDate,
//   endDate,
//   onSelectDate,
// }: Props) {
//   const [open, setOpen] = useState(false);

//   const dateRange: DateRange | undefined =
//     startDate || endDate
//       ? {
//           from: parseDate(startDate),
//           to: parseDate(endDate),
//         }
//       : undefined;

//   const handleDateSelect = (range: DateRange | undefined) => {
//     // setDateRange(range);

//     // 시작일과 종료일 모두 선택된 경우
//     if (range?.from && range.to) {
//       const start = formatDateValue(range.from);
//       const end = formatDateValue(range.to);

//       onSelectDate(start, end);
//       setOpen(false);
//     }
//   };

//   const isDateSelected = Boolean(dateRange?.from && dateRange?.to);

//   return (
//     <div className="flex flex-col gap-5 w-full">
//       {/* 날짜 선택 영역 */}
//       <div className="flex flex-col items-center gap-3 w-full sm:flex-row">
//         {/* 가는 날짜 */}
//         <div className="flex flex-col gap-2 flex-1 w-full min-w-0">
//           {/* <span className="text-sm font-semibold text-[#54635A]">
//             가는 날짜
//           </span> */}

//           <div className="flex items-center gap-2 p-4 border border-[#DEDFD8] rounded-xl bg-white">
//             <CalendarDays className="w-5 h-5 shrink-0 text-[#EC5B3F]" />

//             <span className="text-sm font-semibold text-[#17211B] truncate">
//               {dateRange?.from
//                 ? formatDateLabel(formatDateValue(dateRange.from))
//                 : "가는 날짜"}
//             </span>
//           </div>
//         </div>

//         <ArrowRight className="hidden w-5 h-5 mt-7 shrink-0 text-[#A3AAA3] sm:block" />
//         <ArrowDown className="block w-5 h-5 shrink-0 text-[#A3AAA3] sm:hidden" />

//         {/* 오는 날짜 */}
//         <div className="flex flex-col gap-2 flex-1 w-full min-w-0">
//           {/* <span className="text-sm font-semibold text-[#54635A]">
//             오는 날짜
//           </span> */}

//           <div className="flex items-center gap-2 p-4 border border-[#DEDFD8] rounded-xl bg-white">
//             <CalendarDays className="w-5 h-5 shrink-0 text-[#EC5B3F]" />

//             <span className="text-sm font-semibold text-[#17211B] truncate">
//               {dateRange?.to
//                 ? formatDateLabel(formatDateValue(dateRange.to))
//                 : "오는 날짜"}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* 달력 */}
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             type="button"
//             variant="outline"
//             className="w-full h-12 border-[#DEDFD8] rounded-xl text-[#54635A] hover:border-[#EC5B3F] hover:bg-[#FFF9F6]"
//           >
//             <CalendarDays className="w-4 h-4 mr-2" />
//             {isDateSelected ? "날짜 변경하기" : "여행 날짜 선택하기"}
//           </Button>
//         </PopoverTrigger>

//         <PopoverContent align="center" className="w-auto p-3">
//           <Calendar
//             mode="range"
//             selected={dateRange}
//             onSelect={handleDateSelect}
//             numberOfMonths={1}
//             autoFocus
//             className="rounded-md"
//           />

//           <p className="px-2 pb-2 text-xs text-center text-[#8B958D]">
//             첫 번째 날짜는 출발일, 두 번째 날짜는 도착일로 선택해 주세요.
//           </p>
//         </PopoverContent>
//       </Popover>

//       {/* 선택된 여행 기간 */}
//       {isDateSelected && (
//         <div className="flex justify-between items-center p-4 rounded-xl bg-[#FFF9F6] border border-[#EC5B3F]">
//           <span className="text-sm font-medium text-[#54635A]">
//             총 여행 기간
//           </span>

//           <strong className="text-sm font-bold text-[#EC5B3F]">
//             {Math.floor(
//               (dateRange!.to!.getTime() - dateRange!.from!.getTime()) /
//                 86400000,
//             ) + 1}
//             일
//           </strong>
//         </div>
//       )}
//     </div>
//   );
// }
