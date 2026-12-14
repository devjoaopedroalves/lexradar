"use client";

import React, { useState } from "react";
import { IPhone17ProMax } from "@/components/ui/apple-iphone-17-pro";
import { Scale, CheckCheck, ExternalLink, Calendar, Copy, Check, ArrowLeft, Phone, Video, MoreVertical } from "lucide-react";
import { AnalyzedPublication } from "@/app/api/analyze/route";

interface PhoneMockupProps {
  publication: AnalyzedPublication | null;
  isLoading?: boolean;
}

export default function PhoneMockup({ publication, isLoading }: PhoneMockupProps) {
  const [copied, setCopied] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  const handleCopy = () => {
    if (publication) {
      navigator.clipboard.writeText(publication.processo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCalendar = () => {
    setCalendarAdded(true);
    setTimeout(() => setCalendarAdded(false), 2200);
  };

  return (
    <IPhone17ProMax
      frameColor="graphite"
      time="07:01"
      batteryLevel={97}
      dynamicIslandTitle="LexRadar • DJEN"
      dynamicIslandSub={publication ? `${publication.tribunal.split(" - ")[0]}` : "Sincronizado"}
    >
      {/* WhatsApp App Bar */}
      <div className="bg-[#0D4A38] text-white px-3 py-2 flex items-center justify-between shadow-sm z-20">
        <div className="flex items-center space-x-2">
          <ArrowLeft className="w-4 h-4 opacity-90 cursor-pointer" />
          <div className="w-7 h-7 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-bold text-xs text-white">
            <Scale className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-xs leading-none">LexRadar Controladoria</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
            </div>
            <span className="text-[9px] text-emerald-100/90 leading-tight font-mono">Expediente 07:00 BRT</span>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 text-white/90">
          <Video className="w-3.5 h-3.5" />
          <Phone className="w-3.5 h-3.5" />
          <MoreVertical className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* WhatsApp Chat Body */}
      <div className="flex-1 p-2.5 overflow-y-auto space-y-2 flex flex-col justify-end text-xs">
        {/* Day Pill */}
        <div className="flex justify-center my-0.5">
          <span className="bg-white/90 text-[#525866] text-[9px] font-mono font-medium px-2.5 py-0.5 rounded shadow-sm border border-black/5">
            HOJE • CADERNO DJEN
          </span>
        </div>

        {isLoading ? (
          <div className="bg-white text-[#12151C] p-3.5 rounded-xl rounded-tl-none shadow-sm max-w-[95%] space-y-2 animate-pulse border border-[#E2DDD2]">
            <div className="h-3 bg-[#EDE9DF] rounded w-3/4" />
            <div className="h-2.5 bg-[#F6F4EE] rounded w-1/2" />
            <div className="h-10 bg-[#F6F4EE] rounded" />
          </div>
        ) : publication ? (
          /* WhatsApp Incoming Bubble */
          <div className="bg-white text-[#12151C] p-2.5 rounded-2xl rounded-tl-sm shadow-sm space-y-2 max-w-[97%] border border-[#DCD6C8]">
            {/* Header Badge */}
            <div className="border-b border-[#EDE9DF] pb-1.5 flex items-center justify-between">
              <span className="font-bold text-[9px] text-[#0D4A38] uppercase tracking-wider font-mono">
                Intimação Auditada
              </span>
              <span className="text-[8px] bg-[#0D4A38]/10 text-[#0D4A38] px-1.5 py-0.5 rounded font-mono font-semibold border border-[#0D4A38]/20">
                {publication.oab}
              </span>
            </div>

            {/* Court & Process */}
            <div className="space-y-1">
              <div className="text-[9.5px] text-[#525866] font-medium leading-tight">
                {publication.tribunal.split(" - ")[0]} • {publication.vara}
              </div>
              <div className="flex items-center justify-between bg-[#F6F4EE] px-2 py-1 rounded-md border border-[#DCD6C8]">
                <span className="font-mono text-[10px] font-bold text-[#12151C] tracking-tight tabular-nums">
                  {publication.processo}
                </span>
                <button
                  onClick={handleCopy}
                  className="p-0.5 hover:bg-[#EDE9DF] rounded text-[#525866] transition-colors active:scale-95"
                  title="Copiar número CNJ"
                >
                  {copied ? <Check className="w-3 h-3 text-[#0D4A38]" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* Determination Box (Full 1px inset box instead of side-tab) */}
            <div className="bg-[#FFFBEB] border border-[#9A5B13]/25 p-2 rounded-md text-[10px] text-[#12151C] leading-snug">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[8.5px] uppercase font-mono font-bold text-[#9A5B13] tracking-wider">
                  Comando Judicial Extraído
                </span>
                <span className="text-[8px] font-mono text-[#9A5B13]/80">{publication.tipoAto}</span>
              </div>
              <p className="font-medium text-[#12151C]">{publication.determinacao}</p>
            </div>

            {/* CPC Deadline Box */}
            <div className="bg-[#F6F4EE] p-2 rounded-md border border-[#DCD6C8] space-y-1 tabular-nums">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="text-[#525866]">Contagem CPC (Art. 219):</span>
                <span className="font-mono font-semibold text-[#12151C]">{publication.prazoDias} dias úteis</span>
              </div>
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="text-[#525866]">Início (Art. 224 § 3º):</span>
                <span className="font-mono text-[#12151C]">{publication.calculoPrazo.dataInicioContagem}</span>
              </div>
              <div className="flex items-center justify-between border-t border-[#DCD6C8] pt-1 text-[10px]">
                <span className="font-bold text-[#A62B1F] uppercase font-mono text-[9px]">Prazo Fatal (23h59):</span>
                <span className="font-bold text-[#A62B1F] font-mono text-[11px] bg-[#A62B1F]/10 px-1.5 py-0.5 rounded border border-[#A62B1F]/20">
                  {publication.calculoPrazo.dataVencimentoFatal}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              <a
                href="#demonstracao"
                className="flex items-center justify-center gap-1 bg-[#EDE9DF] hover:bg-[#E2DDD2] text-[#12151C] text-[9px] py-1.5 rounded font-semibold transition-colors active:scale-[0.98]"
              >
                <ExternalLink className="w-2.5 h-2.5 text-[#0D4A38]" />
                Certidão DJEN
              </a>
              <button
                onClick={handleCalendar}
                className="flex items-center justify-center gap-1 bg-[#0D4A38] hover:bg-[#09382a] text-white text-[9px] py-1.5 rounded font-semibold transition-colors active:scale-[0.98]"
              >
                {calendarAdded ? (
                  <>
                    <Check className="w-2.5 h-2.5" />
                    Agendado
                  </>
                ) : (
                  <>
                    <Calendar className="w-2.5 h-2.5" />
                    + Pauta PJe
                  </>
                )}
              </button>
            </div>

            {/* Timestamp & Ticks */}
            <div className="flex items-center justify-end space-x-1 text-[8.5px] text-[#525866] font-mono pt-0.5">
              <span>07:01 BRT</span>
              <CheckCheck className="w-3.5 h-3.5 text-[#0D4A38]" />
            </div>
          </div>
        ) : null}
      </div>

      {/* WhatsApp Input Bar */}
      <div className="bg-[#EDE9DF] p-2 flex items-center space-x-2 border-t border-[#DCD6C8]">
        <div className="flex-1 bg-white rounded-full px-3 py-1 text-[9.5px] text-[#525866] border border-[#DCD6C8] font-mono">
          Digite /pauta ou número CNJ...
        </div>
        <div className="w-6 h-6 rounded-full bg-[#0D4A38] flex items-center justify-center text-white text-[9px]">
          ▶
        </div>
      </div>
    </IPhone17ProMax>
  );
}
