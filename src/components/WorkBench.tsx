"use client";

import React, { useState } from "react";
import { AnalyzedPublication } from "@/app/api/analyze/route";
import {
  Copy,
  Check,
  RefreshCw,
  FileText,
  Scale,
  CalendarClock,
  Sparkles,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { DirectionAwareTabs } from "@/components/ui/direction-aware-tabs";
import { TextureCardStyled } from "@/components/ui/texture-card";
import { TextureButton } from "@/components/ui/texture-button";

const SAMPLE_PUBLICATIONS: AnalyzedPublication[] = [
  {
    processo: "1042312-88.2024.8.26.0100",
    tribunal: "TJSP - Tribunal de Justiça de São Paulo",
    vara: "12ª Vara Cível do Foro Central",
    oab: "Modo Teste (Sem OAB)",
    partes: {
      autor: "Marcos Vinicius & Associados",
      reu: "Banco Santander (Brasil) S.A.",
    },
    tipoAto: "Intimação para Réplica (15d)",
    resumoExecutivo:
      "O banco réu apresentou contestação. O juiz abriu prazo de 15 dias úteis para manifestação em réplica.",
    determinacao:
      "Manifestar-se em réplica sobre a contestação e documentos juntados às fls. 145/180 no prazo de 15 dias úteis.",
    prazoDias: 15,
    artigoCpc: "Art. 350 c/c Arts. 219 e 224 do CPC/2015",
    urgencia: "ALTA",
    textoBruto:
      "Processo 1042312-88.2024.8.26.0100 - Procedimento Comum Cível - Contratos Bancários - Marcos Vinicius & Associados - Banco Santander (Brasil) S.A. - Vistos. Fls. 145/180: Manifeste-se o autor, em réplica, sobre a contestação e documentos juntados, no prazo legal de 15 (quinze) dias úteis (Art. 350 do CPC). Após, tornem conclusos para saneamento. Intimem-se.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "26/11/2026",
      prazoDiasUteis: 15,
      feriadosIgnorados: [
        "07/11/2026 (Sábado - Art. 219 CPC)",
        "08/11/2026 (Domingo - Art. 219 CPC)",
        "14/11/2026 (Sábado - Art. 219 CPC)",
        "15/11/2026 (Proclamação da República)",
        "20/11/2026 (Dia da Consciência Negra - Lei 14.759/23)",
        "21/11/2026 (Sábado - Art. 219 CPC)",
        "22/11/2026 (Domingo - Art. 219 CPC)",
      ],
      explicacaoLegal: [
        "Disponibilização no DJEN: 03/11/2026 (Art. 224, § 2º CPC).",
        "Publicação considerada: 04/11/2026 (1º dia útil seguinte).",
        "Início da Contagem: 05/11/2026 (Art. 224, § 3º CPC).",
        "Prazo Fatal (15 dias úteis): 26/11/2026 às 23:59.",
      ],
    },
  },
  {
    processo: "0089412-15.2025.8.19.0001",
    tribunal: "TJRJ - Tribunal de Justiça do Rio de Janeiro",
    vara: "4ª Vara Empresarial da Capital",
    oab: "Modo Teste (Sem OAB)",
    partes: {
      autor: "Construtora Horizonte Sul Ltda.",
      reu: "Seguradora Atlântica S.A.",
    },
    tipoAto: "Sentença • Embargos (5d)",
    resumoExecutivo:
      "Sentença proferida julgando parcialmente procedentes os pedidos. Aberto prazo de 5 dias úteis para Embargos de Declaração.",
    determinacao:
      "Ciência da sentença de fls. 310/318. Prazo de 5 dias úteis para oposição de Embargos de Declaração.",
    prazoDias: 5,
    artigoCpc: "Art. 1.023 c/c Arts. 219 e 224 do CPC/2015",
    urgencia: "CRITICA",
    textoBruto:
      "Processo 0089412-15.2025.8.19.0001 - Procedimento Comum - Construtora Horizonte Sul Ltda. X Seguradora Atlântica S.A. - Pelo exposto, JULGO PARCIALMENTE PROCEDENTES os pedidos na forma do art. 487, I do CPC. Custas pro rata. Publicada eletronicamente. Intimem-se as partes para ciência da sentença, correndo o prazo de 5 (cinco) dias para eventuais embargos de declaração.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "11/11/2026",
      prazoDiasUteis: 5,
      feriadosIgnorados: [
        "07/11/2026 (Sábado - Art. 219 CPC)",
        "08/11/2026 (Domingo - Art. 219 CPC)",
      ],
      explicacaoLegal: [
        "Disponibilização no DJEN: 03/11/2026.",
        "Publicação considerada: 04/11/2026.",
        "Início da Contagem: 05/11/2026.",
        "Prazo Fatal (5 dias úteis): 11/11/2026 às 23:59.",
      ],
    },
  },
  {
    processo: "5012984-44.2024.4.03.6100",
    tribunal: "TRF3 - Justiça Federal da 3ª Região",
    vara: "8ª Vara Cível Federal de São Paulo",
    oab: "Modo Teste (Sem OAB)",
    partes: {
      autor: "Indústria Metalúrgica Vale S.A.",
      reu: "União Federal (Fazenda Nacional)",
    },
    tipoAto: "Laudo Pericial Contábil (15d)",
    resumoExecutivo:
      "Laudo pericial juntado aos autos. Determinada a intimação das partes para manifestação em 15 dias úteis.",
    determinacao:
      "Manifestar-se sobre o laudo pericial contábil juntado no ID 29481920 no prazo comum de 15 dias úteis.",
    prazoDias: 15,
    artigoCpc: "Art. 477, § 1º c/c Art. 219 do CPC/2015",
    urgencia: "ALTA",
    textoBruto:
      "Processo 5012984-44.2024.4.03.6100 - Procedimento Comum - Indústria Metalúrgica Vale S.A. X União Federal - Ato Ordinatório: Juntado o laudo pericial contábil no ID 29481920, intimem-se as partes para que se manifestem no prazo comum de 15 (quinze) dias úteis, nos termos do art. 477, § 1º, do Código de Processo Civil.",
    calculoPrazo: {
      dataDisponibilizacao: "03/11/2026",
      dataPublicacao: "04/11/2026",
      dataInicioContagem: "05/11/2026",
      dataVencimentoFatal: "26/11/2026",
      prazoDiasUteis: 15,
      feriadosIgnorados: [
        "07/11/2026 (Sábado - Art. 219 CPC)",
        "08/11/2026 (Domingo - Art. 219 CPC)",
        "15/11/2026 (Proclamação da República)",
        "20/11/2026 (Consciência Negra - Lei 14.759/23)",
      ],
      explicacaoLegal: [
        "Disponibilização no DJEN: 03/11/2026.",
        "Publicação considerada: 04/11/2026.",
        "Início da Contagem: 05/11/2026.",
        "Prazo Fatal (15 dias úteis): 26/11/2026 às 23:59.",
      ],
    },
  },
];

export default function WorkBench() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [customText, setCustomText] = useState(SAMPLE_PUBLICATIONS[0].textoBruto);
  const [currentPub, setCurrentPub] = useState<AnalyzedPublication>(SAMPLE_PUBLICATIONS[0]);
  const [dispDateInput, setDispDateInput] = useState("2026-11-03");
  const [customPrazo, setCustomPrazo] = useState<number>(15);
  const [liveCourt, setLiveCourt] = useState("TJSP");
  const [liveKeyword, setLiveKeyword] = useState("sentença");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isFetchingCnj, setIsFetchingCnj] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleSelectSample = (index: number) => {
    setSelectedIndex(index);
    const pub = SAMPLE_PUBLICATIONS[index];
    setCustomText(pub.textoBruto);
    setCustomPrazo(pub.prazoDias);
    setCurrentPub(pub);
  };

  const runCalculation = async (textToUse: string, dateToUse: string, prazoToUse: number) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          textoBruto: textToUse,
          dataDisponibilizacao: dateToUse,
          prazoDias: prazoToUse,
        }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setCurrentPub(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFetchFromCnjWithoutOab = async () => {
    setIsFetchingCnj(true);
    try {
      const res = await fetch(
        `/api/djen-live?tribunal=${encodeURIComponent(liveCourt)}&termo=${encodeURIComponent(liveKeyword)}&prazo=${customPrazo}`
      );
      const json = await res.json();
      if (json.success && json.items && json.items.length > 0) {
        const first = json.items[0];
        setCurrentPub(first);
        setCustomText(first.textoBruto);
        setCustomPrazo(first.prazoDias);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsFetchingCnj(false);
    }
  };

  const copyFormattedAlert = () => {
    const text = `*LEXRADAR • RESUMO DE INTIMAÇÃO*\nProcesso: ${currentPub.processo}\nÓrgão: ${currentPub.tribunal} (${currentPub.vara})\nO que o juiz mandou fazer: ${currentPub.determinacao}\nPrazo Legal: ${currentPub.prazoDias} dias úteis (${currentPub.artigoCpc})\nInício da Contagem: ${currentPub.calculoPrazo.dataInicioContagem}\n*PRAZO FATAL: ${currentPub.calculoPrazo.dataVencimentoFatal} às 23:59*`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const tabs = [
    { id: 0, label: "Caso 1 • Réplica Cível (15d)" },
    { id: 1, label: "Caso 2 • Embargos Urgentes (5d)" },
    { id: 2, label: "Caso 3 • Laudo Pericial (15d)" },
  ];

  return (
    <section id="demonstracao" className="py-20 bg-[#F6F4EE] border-b border-[#DCD6C8] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#12151C] tracking-tight">
              Teste o Leitor de Diário e a Calculadora CPC Agora (Sem OAB)
            </h2>
            <p className="text-[#525866] text-base max-w-2xl mt-2 leading-relaxed">
              Puxe uma publicação real direto do CNJ sem precisar de OAB, mude a data ou o prazo em dias úteis (incluindo recesso de dezembro) e veja o resumo pronto para WhatsApp na hora.
            </p>
          </div>

          <DirectionAwareTabs
            tabs={tabs}
            activeTab={selectedIndex}
            onChange={handleSelectSample}
          />
        </div>

        {/* Live CNJ Search Bar (Zero OAB Needed) */}
        <TextureCardStyled className="mb-8">
          <div className="p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-4">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                  1. Buscar no Tribunal (Sem OAB)
                </label>
                <select
                  value={liveCourt}
                  onChange={(e) => setLiveCourt(e.target.value)}
                  className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#12151C] focus:outline-none"
                >
                  <option value="TJSP">TJSP • Tribunal de Justiça de SP</option>
                  <option value="TJRJ">TJRJ • Tribunal de Justiça do RJ</option>
                  <option value="TJMG">TJMG • Tribunal de Justiça de MG</option>
                  <option value="TRT2">TRT-2 • Justiça do Trabalho (SP)</option>
                  <option value="TRF3">TRF-3 • Justiça Federal (3ª Região)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                  2. Tipo de Ato ou Palavra-Chave
                </label>
                <select
                  value={liveKeyword}
                  onChange={(e) => setLiveKeyword(e.target.value)}
                  className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#12151C] focus:outline-none"
                >
                  <option value="sentença">Sentença / Apelação</option>
                  <option value="contestação">Contestação / Réplica</option>
                  <option value="embargos">Embargos de Declaração (5d)</option>
                  <option value="perícia">Laudo Pericial / Perito</option>
                  <option value="penhora">Execução / Penhora / Bloqueio</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                  3. Simular Data de Saída no Diário
                </label>
                <input
                  type="date"
                  value={dispDateInput}
                  onChange={(e) => {
                    setDispDateInput(e.target.value);
                    runCalculation(customText, e.target.value, customPrazo);
                  }}
                  className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#12151C] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <TextureButton
                variant="chancery"
                size="default"
                onClick={handleFetchFromCnjWithoutOab}
                disabled={isFetchingCnj}
              >
                <Search className={`w-3.5 h-3.5 ${isFetchingCnj ? "animate-spin" : ""}`} />
                <span>
                  {isFetchingCnj ? "Puxando do CNJ..." : "Puxar Publicação Real no CNJ"}
                </span>
              </TextureButton>
            </div>
          </div>
        </TextureCardStyled>

        {/* Two-Column Forensic Inspection Bench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT 6 COLS: Raw Gazette Input + Custom Deadline Controls */}
          <div className="lg:col-span-6 flex flex-col">
            <TextureCardStyled className="h-full flex flex-col">
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2DDD2]">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#525866]" />
                      <span className="text-xs font-mono uppercase tracking-wider text-[#12151C] font-bold">
                        Como Sai no Diário Oficial (Texto Bruto Editável)
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#525866] bg-[#EDE9DF] px-2.5 py-0.5 rounded border border-[#DCD6C8]">
                      {currentPub.tribunal.split(" - ")[0]}
                    </span>
                  </div>

                  <label htmlFor="djen-raw-textarea" className="sr-only">
                    Texto bruto da publicação no Diário Oficial
                  </label>
                  <textarea
                    id="djen-raw-textarea"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    rows={6}
                    className="w-full bg-[#F6F4EE] border border-[#CFC8B8] rounded-xl p-4 text-xs sm:text-sm font-mono text-[#12151C] leading-relaxed focus:outline-none focus:border-[#0D4A38] transition-colors resize-none shadow-inner"
                    placeholder="Cole aqui qualquer publicação jurídica ou edite o texto para testar..."
                  />

                  {/* Quick Deadline Pill Selector */}
                  <div className="mt-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#12151C] font-bold mb-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#0D4A38]" />
                      <span>Testar Contagem com Outro Prazo (Dias Úteis):</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { days: 5, label: "5 dias (Embargos)" },
                        { days: 8, label: "8 dias (Trabalhista CLT)" },
                        { days: 10, label: "10 dias (Agravo)" },
                        { days: 15, label: "15 dias (Contestação / Apelação)" },
                        { days: 30, label: "30 dias (Fazenda Pública)" },
                      ].map((p) => (
                        <button
                          key={p.days}
                          type="button"
                          onClick={() => {
                            setCustomPrazo(p.days);
                            runCalculation(customText, dispDateInput, p.days);
                          }}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition-all cursor-pointer ${
                            customPrazo === p.days
                              ? "bg-[#0D4A38] text-[#F6F4EE] border-[#0D4A38]"
                              : "bg-[#F6F4EE] text-[#525866] border-[#DCD6C8] hover:border-[#12151C]"
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Holiday & Recess Exclusion Ledger */}
                <div className="mt-5 bg-[#EDE9DF]/70 border border-[#DCD6C8] rounded-xl p-4">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#12151C] mb-2">
                    <span>Sábados, Domingos e Feriados Pulados pelo Robô</span>
                    <span className="text-[#0D4A38]">
                      {currentPub.calculoPrazo.feriadosIgnorados.length} dias pulados
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                    {currentPub.calculoPrazo.feriadosIgnorados.map((feriado, i) => (
                      <span
                        key={i}
                        className="text-[10.5px] font-mono bg-[#F6F4EE] text-[#525866] px-2 py-0.5 rounded border border-[#DCD6C8]"
                      >
                        {feriado}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2DDD2] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#525866] font-mono">
                    Dica: Mude a data acima para <strong>15/12/2026</strong> para ver a suspensão do recesso forense.
                  </span>
                  <TextureButton
                    variant="primary"
                    size="sm"
                    onClick={() => runCalculation(customText, dispDateInput, customPrazo)}
                    disabled={isAnalyzing}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? "animate-spin" : ""}`} />
                    <span>{isAnalyzing ? "Calculando..." : "Recalcular Prazo"}</span>
                  </TextureButton>
                </div>
              </div>
            </TextureCardStyled>
          </div>

          {/* RIGHT 6 COLS: Structured Forensic Dossier Output */}
          <div className="lg:col-span-6 flex flex-col">
            <TextureCardStyled className="h-full flex flex-col">
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2DDD2]">
                    <div className="flex items-center gap-2">
                      <Scale className="w-4 h-4 text-[#0D4A38]" />
                      <span className="text-xs font-mono uppercase tracking-wider text-[#0D4A38] font-bold">
                        Como Chega Mastigado no Seu WhatsApp às 07:00
                      </span>
                    </div>
                    <TextureButton
                      variant="secondary"
                      size="sm"
                      onClick={copyFormattedAlert}
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0D4A38]" />
                          <span className="text-[#0D4A38]">Copiado p/ WhatsApp</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Mensagem</span>
                        </>
                      )}
                    </TextureButton>
                  </div>

                  {/* Process Metadata Header */}
                  <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-xl p-4 mb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono text-[#525866]">
                        {currentPub.tribunal} • {currentPub.vara}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-[#0D4A38] bg-[#0D4A38]/10 px-2 py-0.5 rounded border border-[#0D4A38]/20">
                        {currentPub.oab}
                      </span>
                    </div>
                    <div className="text-lg sm:text-xl font-mono font-bold text-[#12151C] tracking-tight tabular-nums">
                      {currentPub.processo}
                    </div>
                    <div className="text-xs text-[#525866] mt-1">
                      <strong className="text-[#12151C]">Partes:</strong> {currentPub.partes.autor} × {currentPub.partes.reu}
                    </div>
                  </div>

                  {/* Extracted Judicial Determination */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#9A5B13] font-bold mb-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        O Que o Juiz Mandou Você Fazer
                      </span>
                      <span>{currentPub.tipoAto}</span>
                    </div>
                    <div className="bg-[#FFFBEB] border border-[#9A5B13]/30 rounded-xl p-3.5 text-sm text-[#12151C] font-medium leading-relaxed">
                      {currentPub.determinacao}
                    </div>
                  </div>
                </div>

                {/* Statutory CPC Timeline Table */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#525866] font-bold mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5 text-[#0D4A38]" />
                      Memória de Cálculo ({currentPub.artigoCpc})
                    </span>
                    <span>{currentPub.prazoDias} dias úteis</span>
                  </div>

                  <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-xl divide-y divide-[#E2DDD2] text-xs font-mono tabular-nums">
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-[#525866]">1. Saiu no Diário Eletrônico (Art. 224 § 2º):</span>
                      <span className="text-[#12151C] font-semibold">
                        {currentPub.calculoPrazo.dataDisponibilizacao}
                      </span>
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-[#525866]">2. Data Oficial de Publicação (1º dia útil):</span>
                      <span className="text-[#12151C] font-semibold">
                        {currentPub.calculoPrazo.dataPublicacao}
                      </span>
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-[#525866]">3. Primeiro Dia da Contagem (Art. 224 § 3º):</span>
                      <span className="text-[#0D4A38] font-bold">
                        {currentPub.calculoPrazo.dataInicioContagem}
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between bg-[#A62B1F]/10 rounded-b-xl">
                      <span className="text-[#A62B1F] font-bold uppercase">
                        4. Último Dia p/ Protocolar (23h59):
                      </span>
                      <span className="text-[#A62B1F] font-bold text-sm bg-white px-2.5 py-0.5 rounded border border-[#A62B1F]/30 shadow-sm">
                        {currentPub.calculoPrazo.dataVencimentoFatal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TextureCardStyled>
          </div>
        </div>
      </div>
    </section>
  );
}
