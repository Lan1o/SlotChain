"use client";
import Link from "next/link";
import { SlotRow, TIMES } from "~~/components/slotchain/SlotRow";
export default function Home() {
  return <main className="mx-auto w-full max-w-2xl px-5 py-10">
    <p className="text-sm opacity-70">SLOTCHAIN / РАСПИСАНИЕ</p>
    <h1 className="text-3xl font-bold mt-2">Аудитория 301</h1>
    <p className="opacity-70 mb-6">Пять слотов одного условного учебного дня. Данные из локального блокчейна.</p>
    <div className="grid gap-3">{TIMES.map((_, index) => <SlotRow key={index} index={index} />)}</div>
    <Link href="/booking" className="btn btn-primary mt-6">Управлять бронированием</Link>
  </main>;
}
