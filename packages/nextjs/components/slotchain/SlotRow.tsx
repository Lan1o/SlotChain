"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { zeroAddress } from "viem";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export const TIMES = ["09:00–10:30", "10:30–12:00", "12:00–13:30", "13:30–15:00", "15:00–16:30"];

export function SlotRow({ index, editable = false }: { index: number; editable?: boolean }) {
  const { address, chainId } = useAccount();
  const slot = BigInt(index);
  const { data: owner, isError: ownerReadFailed, refetch } = useScaffoldReadContract({
    contractName: "SlotChain", functionName: "getBooking", args: [slot], watch: true,
  });
  const { data: available, isError: availabilityReadFailed, refetch: refreshAvailability } = useScaffoldReadContract({
    contractName: "SlotChain", functionName: "isAvailable", args: [slot], watch: true,
  });
  const { writeContractAsync } = useScaffoldWriteContract({ contractName: "SlotChain" });
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const mine = !!owner && !!address && owner.toLowerCase() === address.toLowerCase();
  const free = owner === zeroAddress && available === true;
  const readFailed = ownerReadFailed || availabilityReadFailed;
  const ready = owner !== undefined && available !== undefined && !readFailed;
  async function submit() {
    setPending(true); setFailed(false); setStatus("Ожидание подписи и подтверждения транзакции…");
    try {
      const hash = await writeContractAsync({ functionName: mine ? "cancelBooking" : "bookSlot", args: [slot] });
      if (!hash) throw new Error("Транзакция не подтверждена");
      setStatus(mine ? "Бронирование отменено" : "Бронирование успешно создано");
      await Promise.all([refetch(), refreshAvailability()]);
    } catch (error) {
      setFailed(true); setStatus(error instanceof Error ? error.message : "Транзакция отклонена");
    } finally { setPending(false); }
  }
  return <div className="rounded-xl border border-base-300 bg-base-100 p-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><div className="font-semibold text-lg">{TIMES[index]}</div>
      <div className="text-sm opacity-70 break-all">{readFailed ? "Ошибка чтения" : !ready ? "Загрузка…" : free ? "Свободно" : mine ? "Моя бронь" : `Занято: ${owner}`}</div></div>
      {editable && <button className={`btn btn-sm ${mine ? "btn-outline" : "btn-primary"}`} disabled={!ready || !address || chainId !== 31337 || pending || (!free && !mine)} onClick={submit}>{pending ? "Ожидание…" : mine ? "Отменить" : "Забронировать"}</button>}
    </div>
    {editable && status && <p role={failed ? "alert" : "status"} className={`mt-2 text-sm break-all ${failed ? "text-error" : pending ? "" : "text-success"}`}>{status}</p>}
  </div>;
}
