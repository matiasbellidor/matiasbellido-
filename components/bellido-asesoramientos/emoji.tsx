import Image from "next/image";
/* Los mismos PNG de /fitness y /educativo (sin duplicarlos) */
import barChart from "@/public/fitness/emojis/bar-chart.png";
import book from "@/public/fitness/emojis/book.png";
import calendar from "@/public/fitness/emojis/calendar.png";
import chartUp from "@/public/fitness/emojis/chart-up.png";
import moneyBag from "@/public/fitness/emojis/money-bag.png";
import plate from "@/public/fitness/emojis/plate.png";
import speech from "@/public/fitness/emojis/speech.png";
import weightlifter from "@/public/fitness/emojis/weightlifter.png";
import handshake from "@/public/fitness/emojis/handshake.png";
import target from "@/public/fitness/emojis/target.png";
import telephone from "@/public/fitness/emojis/telephone.png";
import magnifier from "@/public/educativo/emojis/magnifier.png";
import classicalBuilding from "@/public/educativo/emojis/classical-building.png";

/* Emojis de Apple (© Apple Inc.) como imagen, igual que en las dos landings:
   lo que ilustra un contenido es un emoji; los controles siguen con lucide.
   El mismo concepto lleva el mismo emoji que en su landing (mesociclos 📊,
   alimentación 🍽️, seguimiento 💬). */
const EMOJI = {
  barChart, // 📊
  book, // 📖
  calendar, // 📅
  chartUp, // 📈
  classicalBuilding, // 🏛️
  handshake, // 🤝
  magnifier, // 🔍
  moneyBag, // 💰
  plate, // 🍽️
  speech, // 💬
  target, // 🎯
  telephone, // ☎️
  weightlifter, // 🏋️
} as const;

export type HubEmojiName = keyof typeof EMOJI;

/* Decorativo (alt vacío): el texto de al lado dice lo mismo */
export function HubEmoji({ name, className = "w-7 h-7" }: { name: HubEmojiName; className?: string }) {
  return (
    <Image
      src={EMOJI[name]}
      alt=""
      width={56}
      height={56}
      draggable={false}
      data-emoji={name}
      className={`shrink-0 select-none ${className}`}
    />
  );
}
