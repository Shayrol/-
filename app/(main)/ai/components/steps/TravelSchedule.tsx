// // 사용 안함

// "use client";

// import { useState } from "react";
// import { CalendarDays, Check, Clock3 } from "lucide-react";
// import DatePicker from "../DatePicker";
// import { TravelPeriod } from "@/public/types/travel/recommendation";

// interface Props {
//   value: TravelPeriod;
//   onChange: (value: TravelPeriod) => void;
// }

// const TRAVEL_PERIOD = [
//   { title: "당일치기", days: 1, comment: "가볍게 떠나는 하루" },
//   { title: "1박 2일", days: 2, comment: "여유롭게 즐기는 여행" },
//   { title: "2박 3일", days: 3, comment: "조금 더 깊이 있는 여행" },
//   { title: "3박 4일", days: 4, comment: "충분히 즐기는 여행" },
// ];

// export default function TravelScheduleStep({ value, onChange }: Props) {
//   const handleSelectDuration = (days: number) => {
//     onChange({
//       type: "duration",
//       days,
//     });
//   };

//   const handleSelectDate = (startDate: string, endDate: string) => {
//     onChange({
//       type: "date",
//       startDate,
//       endDate,
//     });
//   };

//   return (
//     <section className="flex flex-col gap-8 w-full">
//       <div className="flex flex-col justify-center items-center gap-3">
//         <span className="text-xs font-bold text-[#EC5B3F]">STEP 06</span>
//         <h1 className="text-2xl font-normal text-[#17211B]">
//           언제 여행을 떠나고 싶나요?
//         </h1>
//         <p className="text-sm font-normal text-[#647069]">
//           여행 날짜를 선택하면 일정에 꼭 맞는 장소를 추천해 드릴게요.
//         </p>
//       </div>

//       {/* 날짜 직접 선택 */}
//       <div className="flex flex-col gap-4">
//         <div className="flex items-center gap-2">
//           <CalendarDays className="w-5 h-5 text-[#EC5B3F]" />
//           <h2 className="text-lg font-bold text-[#17211B]">
//             날짜를 직접 선택할게요
//           </h2>
//         </div>

//         <DatePicker
//           startDate={value.type === "date" ? value.startDate : ""}
//           endDate={value.type === "date" ? value.endDate : ""}
//           onSelectDate={handleSelectDate}
//           isActive={value.type === "date"}
//         />
//       </div>

//       {/* 구분선 */}
//       <div className="flex items-center gap-3">
//         <div className="flex-1 h-px bg-[#DEDFD8]" />
//         <span className="text-xs font-medium text-[#A3AAA3]">또는</span>
//         <div className="flex-1 h-px bg-[#DEDFD8]" />
//       </div>

//       {/* 기간 선택 */}
//       <div className="flex flex-col gap-4">
//         <div>
//           <div className="flex items-center gap-2">
//             <Clock3 className="w-5 h-5 text-[#EC5B3F]" />
//             <h2 className="text-lg font-bold text-[#17211B]">
//               많이 선택하는 일정
//             </h2>
//           </div>

//           <span className="text-xs font-normal text-[#8A928D]">
//             날짜를 아직 정하지 않았다면 일정부터 골라도 좋아요.
//           </span>
//         </div>

//         <div className="grid grid-cols-2 gap-3">
//           {TRAVEL_PERIOD.map((item) => {
//             const isSelected =
//               value.type === "duration" && value.days === item.days;

//             return (
//               <button
//                 key={item.days}
//                 type="button"
//                 onClick={() => handleSelectDuration(item.days)}
//                 className={`
//                   relative flex flex-col items-start gap-2 p-4
//                   border rounded-xl text-left transition-all duration-200
//                   ${
//                     isSelected
//                       ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F] bg-[#FFF9F6]"
//                       : "border-[#DEDFD8] bg-white hover:border-[#EC5B3F]/50"
//                   }
//                 `}
//               >
//                 <strong className="text-base font-bold text-[#54635A]">
//                   {item.title}
//                 </strong>

//                 <span className="text-xs text-[#8B958D]">{item.comment}</span>

//                 <span
//                   className={`
//                     absolute top-3 right-3 flex justify-center items-center
//                     w-6 h-6 rounded-full border transition-all
//                     ${
//                       isSelected
//                         ? "border-[#EC5B3F] bg-[#EC5B3F]"
//                         : "border-[#C7CBC5]"
//                     }
//                   `}
//                 >
//                   <Check
//                     className={`
//                       w-4 h-4 text-white transition-all
//                       ${
//                         isSelected
//                           ? "scale-100 opacity-100"
//                           : "scale-50 opacity-0"
//                       }
//                     `}
//                   />
//                 </span>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
