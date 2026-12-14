"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Play, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { TextureButton } from "@/components/ui/texture-button";
import { TextureCardStyled } from "@/components/ui/texture-card";
import PhoneMockup from "./PhoneMockup";
import { AnalyzedPublication } from "@/app/api/analyze/route";

interface HeroProps {
  onOpenTrial: (oab?: string) => void;
}

const HERO_CASES: AnalyzedPublication[] = [
  {
    processo: "1042312-88.2024.8.26.0100",
    tribunal: "TJSP - Tribunal de Justiça de São Paulo",
    vara: "12ª Vara Cível Central",
    oab: "Simulação Livre (Sem OAB)",
    partes: {
      autor: "Marcos Vinicius & Associados",
      reu: "Banco Santander (Brasil) S.A.",
    },
    tipoAto: "Réplica à Contestação (15d)",
    resumoExecutivo:
      "O banco apresentou contestação. O juiz abriu prazo de 15 dias úteis para você rebater os argumentos.",
    determinacao:
      "Apresentar réplica sobre a contestação e documentos juntados pelo banco (fls. 145/180).",
    prazoDias: 15,
    artigoCpc: "Art. 350 c/c Arts. 219 e 224 do CPC",
    urgencia: "ALTA",
    textoBruto:
      "Processo 1042312-88.2024.8.26.0100 - Procedimento Comum Cível - Bancários - Marcos Vinicius & Associados - Banco Santander S.A. - Vistos. Fls. 145/180: Manifeste-se o autor, em réplica, sobre a contestação e documentos juntados, no prazo legal de 15 (quinze) dias.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "26/11/2026",
      prazoDiasUteis: 15,
      feriadosIgnorados: [
        "07/11 e 08/11 (Fim de semana)",
        "15/11 (Proclamação da República)",
        "20/11 (Consciência Negra)",
      ],
      explicacaoLegal: [
        "Disponibilização no DJEN: 03/11/2026.",
        "Publicação considerada: 04/11/2026.",
        "Início da contagem: 05/11/2026.",
        "Prazo fatal em 15 dias úteis: 26/11/2026 às 23:59.",
      ],
    },
  },
  {
    processo: "0089412-15.2025.8.19.0001",
    tribunal: "TJRJ - Tribunal de Justiça do Rio de Janeiro",
    vara: "4ª Vara Empresarial da Capital",
    oab: "Simulação Livre (Sem OAB)",
    partes: {
      autor: "Construtora Horizonte Sul Ltda.",
      reu: "Seguradora Atlântica S.A.",
    },
    tipoAto: "Sentença • Embargos (5d)",
    resumoExecutivo:
      "Saiu a sentença julgando parcialmente procedente o pedido. Prazo curto de 5 dias úteis para Embargos.",
    determinacao:
      "Ciência da sentença de fls. 310/318. Prazo de 5 dias úteis para Embargos de Declaração ou 15 dias para Apelação.",
    prazoDias: 5,
    artigoCpc: "Art. 1.023 c/c Arts. 219 e 224 do CPC",
    urgencia: "CRITICA",
    textoBruto:
      "Processo 0089412-15.2025.8.19.0001 - Pelo exposto, JULGO PARCIALMENTE PROCEDENTES os pedidos na forma do art. 487, I do CPC. Intimem-se as partes para ciência da sentença, correndo o prazo de 5 (cinco) dias para eventuais embargos.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "11/11/2026",
      prazoDiasUteis: 5,
      feriadosIgnorados: ["07/11 e 08/11 (Fim de semana)"],
      explicacaoLegal: [
        "Disponibilização no DJEN: 03/11/2026.",
        "Publicação legal: 04/11/2026.",
        "Início da contagem: 05/11/2026.",
        "Prazo fatal (5 dias úteis): 11/11/2026 às 23:59.",
      ],
    },
  },
  {
    processo: "1001482-55.2025.5.02.0014",
    tribunal: "TRT-2 - Justiça do Trabalho (SP)",
    vara: "14ª Vara do Trabalho de São Paulo",
    oab: "Simulação Livre (Sem OAB)",
    partes: {
      autor: "Carlos Eduardo Mendes",
      reu: "Logística Rápida S.A.",
    },
    tipoAto: "Recurso Ordinário CLT (8d)",
    resumoExecutivo:
      "Sentença trabalhista publicada no DEJT. Corre o prazo legal de 8 dias úteis para Recurso Ordinário.",
    determinacao:
      "Intimação da sentença trabalhista. Prazo de 8 dias úteis para interpor Recurso Ordinário (Art. 775 CLT).",
    prazoDias: 8,
    artigoCpc: "Art. 775 da CLT (Contagem em Dias Úteis)",
    urgencia: "ALTA",
    textoBruto:
      "Processo 1001482-55.2025.5.02.0014 - Intimem-se as partes da sentença proferida no ID 89210a. Prazo de 8 (oito) dias úteis para interposição de Recurso Ordinário.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "16/11/2026",
      prazoDiasUteis: 8,
      feriadosIgnorados: [
        "07/11 e 08/11 (Fim de semana)",
        "14/11 e 15/11 (Fim de semana + Feriado)",
      ],
      explicacaoLegal: [
        "Disponibilização no DEJT: 03/11/2026.",
        "Publicação legal: 04/11/2026.",
        "Início da contagem: 05/11/2026.",
        "Prazo fatal (8 dias úteis CLT): 16/11/2026 às 23:59.",
      ],
    },
  },
];

export default function Hero({ onOpenTrial }: HeroProps) {
  const [heroMode, setHeroMode] = useState<"testar" | "oab">("testar");
  const [simTribunal, setSimTribunal] = useState("TJSP");
  const [simPrazo, setSimPrazo] = useState(15);
  const [isFetchingLive, setIsFetchingLive] = useState(false);
  const [liveStatusMsg, setLiveStatusMsg] = useState("");
  const [oabInput, setOabInput] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [currentPub, setCurrentPub] = useState<AnalyzedPublication>(HERO_CASES[0]);

  const handleSelectPreset = (idx: number) => {
    setSelectedIdx(idx);
    setCurrentPub(HERO_CASES[idx]);
    setLiveStatusMsg("");
  };

  const handleTestLiveWithoutOab = async () => {
    setIsFetchingLive(true);
    setLiveStatusMsg("");
    try {
      const res = await fetch(
        `/api/djen-live?tribunal=${encodeURIComponent(simTribunal)}&prazo=${simPrazo}`
      );
      const json = await res.json();
      if (json.success && json.items && json.items.length > 0) {
        setCurrentPub(json.items[0]);
        setLiveStatusMsg(
          json.source === "cnj_live"
            ? `Intimação real extraída agora da API do CNJ (${simTribunal}) — sem precisar de OAB.`
            : `Simulação gerada para ${simTribunal} com cálculo de ${simPrazo} dias úteis.`
        );
      }
    } catch {
      setLiveStatusMsg("Simulação atualizada no celular ao lado.");
    } finally {
      setIsFetchingLive(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenTrial(oabInput);
  };

  return (
    <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-[#DCD6C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT 7 COLUMNS: Punchy Headline + Test Without OAB Box + CPC Statutory Ledger */}
          <div className="lg:col-span-7 pt-2">
            <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[3.3rem] font-semibold tracking-[-0.025em] text-[#12151C] leading-[1.07] mb-5">
              Nunca mais perca um prazo escondido no Diário Oficial. Receba tudo mastigado no WhatsApp às 7h.
            </h1>

            <p className="text-base sm:text-lg text-[#525866] max-w-[60ch] leading-relaxed mb-7">
              Esqueça os PDFs gigantes e a dúvida se sexta-feira teve feriado no tribunal. O LexRadar lê os diários na madrugada, traduz em 2 linhas o que o juiz mandou fazer e entrega o <strong>dia exato do vencimento fatal</strong> no seu celular.
            </p>

            {/* Cult UI TextureCardStyled: Testar Sem OAB ou Ativar Monitoramento */}
            <TextureCardStyled className="mb-8 max-w-2xl">
              <div className="p-4 sm:p-5">
                {/* Mode Switcher Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#E2DDD2]">
                  <div className="inline-flex bg-[#EDE9DF] p-1 rounded-lg border border-[#DCD6C8]">
                    <button
                      type="button"
                      onClick={() => setHeroMode("testar")}
                      className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                        heroMode === "testar"
                          ? "bg-[#0D4A38] text-[#F6F4EE] shadow-sm"
                          : "text-[#525866] hover:text-[#12151C]"
                      }`}
                    >
                      1. Testar Agora (Sem OAB)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroMode("oab")}
                      className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                        heroMode === "oab"
                          ? "bg-[#0D4A38] text-[#F6F4EE] shadow-sm"
                          : "text-[#525866] hover:text-[#12151C]"
                      }`}
                    >
                      2. Receber no Meu WhatsApp
                    </button>
                  </div>

                  <span className="text-[11px] font-mono text-[#0D4A38] bg-[#0D4A38]/10 px-2.5 py-0.5 rounded border border-[#0D4A38]/20 font-semibold">
                    Acesso Livre • Sem Cadastro
                  </span>
                </div>

                {heroMode === "testar" ? (
                  <div>
                    <p className="text-xs text-[#525866] mb-3">
                      Não tem OAB ou quer ver funcionando antes? Escolha um tribunal e um prazo abaixo para puxar uma publicação real do CNJ e ver o alerta mudar no celular ao lado:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                      <div className="sm:col-span-4">
                        <label className="block text-[10px] font-mono uppercase text-[#525866] font-bold mb-1">
                          Tribunal (API CNJ)
                        </label>
                        <select
                          value={simTribunal}
                          onChange={(e) => setSimTribunal(e.target.value)}
                          className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2.5 text-xs font-mono font-bold text-[#12151C] focus:outline-none"
                        >
                          <option value="TJSP">TJSP (São Paulo)</option>
                          <option value="TJRJ">TJRJ (Rio de Janeiro)</option>
                          <option value="TJMG">TJMG (Minas Gerais)</option>
                          <option value="TRT2">TRT-2 (Trabalhista)</option>
                          <option value="TRF3">TRF-3 (Federal)</option>
                        </select>
                      </div>

                      <div className="sm:col-span-4">
                        <label className="block text-[10px] font-mono uppercase text-[#525866] font-bold mb-1">
                          Prazo para Calcular
                        </label>
                        <select
                          value={simPrazo}
                          onChange={(e) => setSimPrazo(Number(e.target.value))}
                          className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2.5 text-xs font-mono font-bold text-[#12151C] focus:outline-none"
                        >
                          <option value={15}>15 dias úteis (Contestação/Apelação)</option>
                          <option value={5}>5 dias úteis (Embargos)</option>
                          <option value={8}>8 dias úteis (Recurso CLT)</option>
                          <option value={10}>10 dias úteis (Agravo)</option>
                        </select>
                      </div>

                      <div className="sm:col-span-4 pt-0 sm:pt-4">
                        <TextureButton
                          type="button"
                          variant="chancery"
                          size="default"
                          className="w-full"
                          onClick={handleTestLiveWithoutOab}
                          disabled={isFetchingLive}
                        >
                          {isFetchingLive ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>Consultando CNJ...</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              <span>Simular Sem OAB</span>
                            </>
                          )}
                        </TextureButton>
                      </div>
                    </div>

                    {liveStatusMsg && (
                      <div className="mt-3 p-2.5 rounded-lg bg-[#0D4A38]/10 border border-[#0D4A38]/25 text-xs font-mono text-[#0D4A38] flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>{liveStatusMsg}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                  >
                    <div className="flex-1 flex items-center bg-[#F6F4EE] border border-[#CFC8B8] focus-within:border-[#0D4A38] rounded-lg px-3.5 py-2.5 transition-colors">
                      <span className="text-[11px] font-mono font-bold text-[#525866] mr-2.5 select-none border-r border-[#DCD6C8] pr-2.5">
                        OAB ou Nome
                      </span>
                      <input
                        type="text"
                        value={oabInput}
                        onChange={(e) => setOabInput(e.target.value)}
                        placeholder="Digite OAB (opcional) ou deixe em branco p/ teste"
                        className="w-full bg-transparent text-[#12151C] placeholder-[#8C929E] focus:outline-none text-sm font-mono"
                      />
                    </div>
                    <TextureButton
                      type="submit"
                      variant="chancery"
                      size="lg"
                      className="shrink-0"
                    >
                      <span>Testar 15 Dias Grátis</span>
                      <ArrowRight className="w-4 h-4" />
                    </TextureButton>
                  </form>
                )}

                <div className="mt-3.5 pt-2.5 border-t border-[#EDE9DF] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#525866]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0D4A38]" />
                    Não pede senha do PJe nem token A3 • 100% via Diário Oficial Público
                  </span>
                  <a
                    href="#demonstracao"
                    className="text-[#0D4A38] font-bold underline hover:opacity-80"
                  >
                    Abrir Calculadora Completa ↓
                  </a>
                </div>
              </div>
            </TextureCardStyled>

            {/* Certidão de Contagem Processual (Art. 219 & 224 CPC/2015) */}
            <div className="max-w-2xl bg-[#EDE9DF]/80 border border-[#DCD6C8] rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#12151C]">
                  Como o Prazo Foi Calculado • {currentPub.artigoCpc}
                </span>
                <span className="text-[11px] font-mono text-[#525866] tabular-nums">
                  Proc. {currentPub.processo}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums">
                <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-lg p-2.5">
                  <div className="text-[10px] font-mono uppercase text-[#525866]">
                    1. Saiu no Diário
                  </div>
                  <div className="text-sm font-mono font-bold text-[#12151C] mt-0.5">
                    {currentPub.calculoPrazo.dataDisponibilizacao}
                  </div>
                  <div className="text-[10px] text-[#525866] mt-0.5">Não conta (Art. 224)</div>
                </div>

                <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-lg p-2.5">
                  <div className="text-[10px] font-mono uppercase text-[#525866]">
                    2. Publicação (D+1)
                  </div>
                  <div className="text-sm font-mono font-bold text-[#12151C] mt-0.5">
                    {currentPub.calculoPrazo.dataPublicacao}
                  </div>
                  <div className="text-[10px] text-[#525866] mt-0.5">1º dia útil seguinte</div>
                </div>

                <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-lg p-2.5">
                  <div className="text-[10px] font-mono uppercase text-[#525866]">
                    3. Dia 1 do Prazo
                  </div>
                  <div className="text-sm font-mono font-bold text-[#0D4A38] mt-0.5">
                    {currentPub.calculoPrazo.dataInicioContagem}
                  </div>
                  <div className="text-[10px] text-[#525866] mt-0.5">
                    +{currentPub.prazoDias} dias úteis
                  </div>
                </div>

                <div className="bg-[#A62B1F]/10 border border-[#A62B1F]/30 rounded-lg p-2.5">
                  <div className="text-[10px] font-mono uppercase font-bold text-[#A62B1F]">
                    4. Último Dia (Fatal)
                  </div>
                  <div className="text-sm font-mono font-bold text-[#A62B1F] mt-0.5">
                    {currentPub.calculoPrazo.dataVencimentoFatal}
                  </div>
                  <div className="text-[10px] font-mono text-[#A62B1F]/90 mt-0.5">
                    Protocolar até 23h59
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Interactive iPhone 17 Pro Max WhatsApp Dispatch in First Viewport */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Case Selector Strip Above Phone */}
            <div className="w-full max-w-[330px] mb-3 bg-[#EDE9DF] border border-[#DCD6C8] p-1.5 rounded-xl flex items-center justify-between gap-1">
              {[
                { label: "Cível • 15d", idx: 0 },
                { label: "Embargos • 5d", idx: 1 },
                { label: "Trabalhista • 8d", idx: 2 },
              ].map((item) => (
                <button
                  key={item.idx}
                  type="button"
                  onClick={() => handleSelectPreset(item.idx)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-mono font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                    selectedIdx === item.idx
                      ? "bg-[#12151C] text-[#F6F4EE] shadow-sm"
                      : "text-[#525866] hover:text-[#12151C]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <PhoneMockup publication={currentPub} isLoading={isFetchingLive} />

            <div className="mt-3 flex items-center gap-2 text-[11px] font-mono text-[#525866]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D4A38]" />
              <span>Clique nos botões acima ou no celular para testar sem OAB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
