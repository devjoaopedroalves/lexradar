"use client";

import React, { useState } from "react";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { TextureCardStyled, TextureCardDark } from "@/components/ui/texture-card";
import { TextureButton } from "@/components/ui/texture-button";
import { DirectionAwareTabs } from "@/components/ui/direction-aware-tabs";

interface PricingProps {
  onOpenTrial: () => void;
}

export default function Pricing({ onOpenTrial }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState(0); // 0 = Mensal, 1 = Anual (-20%)
  const isAnnual = billingCycle === 1;

  const billingTabs = [
    { id: 0, label: "Ciclo Mensal (Sem Fidelidade)" },
    { id: 1, label: "Ciclo Anual (20% de Desconto)" },
  ];

  return (
    <section id="precos" className="py-24 bg-[#F6F4EE] border-b border-[#DCD6C8] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#12151C] tracking-tight">
              Investimento Menor que uma Diligência de Balcão
            </h2>
            <p className="text-[#525866] text-base max-w-2xl mt-2 leading-relaxed">
              Todos os planos incluem 15 dias de teste gratuito no seu WhatsApp, sem exigência de cartão de crédito no protocolo inicial.
            </p>
          </div>

          <DirectionAwareTabs
            tabs={billingTabs}
            activeTab={billingCycle}
            onChange={setBillingCycle}
          />
        </div>

        {/* 3-Column Asymmetric Forensic Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Tier 1: Advogado Autônomo (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <TextureCardStyled className="h-full flex flex-col">
              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD2]">
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-[#12151C]">
                        Advogado Individual
                      </h3>
                      <p className="text-xs text-[#525866] mt-0.5">
                        Para profissionais autônomos em todo o país.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#12151C] bg-[#EDE9DF] px-2.5 py-1 rounded border border-[#DCD6C8]">
                      1 OAB
                    </span>
                  </div>

                  <div className="my-6 tabular-nums">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-mono text-[#525866]">R$</span>
                      <span className="text-4xl font-serif font-bold text-[#12151C]">
                        {isAnnual ? "39" : "49"}
                      </span>
                      <span className="text-lg font-serif font-bold text-[#12151C]">,90</span>
                      <span className="text-xs font-mono text-[#525866] ml-1">/mês</span>
                    </div>
                    <p className="text-[11px] font-mono text-[#525866] mt-1">
                      {isAnnual
                        ? "Faturado anualmente (R$ 478,80/ano)"
                        : "Cobrança mensal • Cancele quando quiser"}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm text-[#12151C] mb-8">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Monitoramento de <strong>1 inscrição OAB</strong> + suplementares</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Varredura no DJEN/CNJ e 91 tribunais às 04h00</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Cálculo de prazo fatal em dias úteis (Art. 219 CPC)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Disparo no WhatsApp titular às 07h00 da manhã</span>
                    </li>
                  </ul>
                </div>

                <TextureButton
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  onClick={onOpenTrial}
                >
                  <span>Testar 15 Dias Grátis</span>
                </TextureButton>
              </div>
            </TextureCardStyled>
          </div>

          {/* Tier 2: Escritório & Sociedade (5 cols - Highlighted in Deep Chancery Slate) */}
          <div className="lg:col-span-5 flex flex-col">
            <TextureCardDark className="h-full flex flex-col">
              <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#252B3B]">
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-[#F6F4EE]">
                        Banca & Sociedade
                      </h3>
                      <p className="text-xs text-[#9BA3B8] mt-0.5">
                        Dupla checagem entre sócios, associados e estagiários.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded border border-emerald-400/30">
                      ATÉ 5 OABs
                    </span>
                  </div>

                  <div className="my-6 tabular-nums">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-mono text-[#9BA3B8]">R$</span>
                      <span className="text-4xl sm:text-5xl font-serif font-bold text-[#F6F4EE]">
                        {isAnnual ? "95" : "119"}
                      </span>
                      <span className="text-lg font-serif font-bold text-[#F6F4EE]">,90</span>
                      <span className="text-xs font-mono text-[#9BA3B8] ml-1">/mês</span>
                    </div>
                    <p className="text-[11px] font-mono text-emerald-400 mt-1">
                      {isAnnual
                        ? "Economia de R$ 288,00/ano no ciclo anual"
                        : "Menos de R$ 24,00 por advogado monitorado"}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm text-[#F6F4EE] mb-8">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Monitoramento simultâneo de <strong>até 5 OABs</strong></span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Envio em cópia para <strong>múltiplos números de WhatsApp</strong> (sócios + controladoria)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Deduplicação automática quando 2 sócios constam na mesma intimação</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Relatório semanal de prazos fatais da semana toda segunda-feira às 07h30</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Exportação em 1 clique para Google Calendar e Outlook</span>
                    </li>
                  </ul>
                </div>

                <TextureButton
                  variant="chancery"
                  size="lg"
                  className="w-full"
                  onClick={onOpenTrial}
                >
                  <span>Ativar 15 Dias Grátis na Banca</span>
                  <ArrowRight className="w-4 h-4" />
                </TextureButton>
              </div>
            </TextureCardDark>
          </div>

          {/* Tier 3: Controladoria Jurídica (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <TextureCardStyled className="h-full flex flex-col">
              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD2]">
                    <div>
                      <h3 className="text-lg font-serif font-semibold text-[#12151C]">
                        Controladoria
                      </h3>
                      <p className="text-xs text-[#525866] mt-0.5">
                        Contencioso de volume.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#12151C] bg-[#EDE9DF] px-2 py-1 rounded border border-[#DCD6C8]">
                      20 OABs
                    </span>
                  </div>

                  <div className="my-6 tabular-nums">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-mono text-[#525866]">R$</span>
                      <span className="text-3xl font-serif font-bold text-[#12151C]">
                        {isAnnual ? "239" : "299"}
                      </span>
                      <span className="text-base font-serif font-bold text-[#12151C]">,90</span>
                      <span className="text-xs font-mono text-[#525866] ml-1">/mês</span>
                    </div>
                    <p className="text-[11px] font-mono text-[#525866] mt-1">
                      API Webhook + Integração ERP
                    </p>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-[#12151C] mb-8">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Até <strong>20 OABs</strong> monitoradas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Monitoramento por CNPJ de clientes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Webhook JSON (Astrea, CPJ, Legal One)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5" />
                      <span>Suporte técnico prioritário via WhatsApp</span>
                    </li>
                  </ul>
                </div>

                <TextureButton
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  onClick={onOpenTrial}
                >
                  <span>Falar com Engenharia</span>
                </TextureButton>
              </div>
            </TextureCardStyled>
          </div>
        </div>

        {/* Bottom Guarantee Ledger */}
        <div className="mt-10 bg-[#EDE9DF] border border-[#DCD6C8] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#525866]">
          <div className="flex items-center gap-2.5 text-[#12151C]">
            <ShieldCheck className="w-4 h-4 text-[#0D4A38] shrink-0" />
            <span>
              <strong>Garantia de Conformidade Processual:</strong> Todos os alertas acompanham o texto original do diário oficial para conferência imediata de fé pública.
            </span>
          </div>
          <span className="shrink-0 text-[#0D4A38] font-bold">LGPD • Dados Públicos CNJ</span>
        </div>
      </div>
    </section>
  );
}
