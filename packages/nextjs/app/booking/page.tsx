"use client";
import Link from "next/link";
import { useAccount } from "wagmi";
import { SlotRow, TIMES } from "~~/components/slotchain/SlotRow";
export default function Booking() {
  const { address, chainId } = useAccount();
  return <main className="mx-auto w-full max-w-2xl px-5 py-10">
    <Link href="/" className="link">← Расписание</Link>
    <h1 className="text-3xl font-bold mt-4">Бронирование</h1>
    <p>Аудитория 301</p>
    <div className="rounded-xl bg-base-200 p-4 my-5 text-sm break-all">{!address ? "Подключите MetaMask через Connect Wallet в верхней панели." : chainId !== 31337 ? "Переключитесь на локальную сеть Hardhat (31337)." : `Кошелёк: ${address}`}</div>
    <div className="grid gap-3">{TIMES.map((_, index) => <SlotRow key={`${address ?? ""}-${chainId ?? ""}-${index}`} index={index} editable />)}</div>
  </main>;
}
