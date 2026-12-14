"use client";

import React from "react";
import { TextureCardDark } from "@/components/ui/texture-card";
import { Check, X, ShieldAlert, Cpu } from "lucide-react";

export default function LegalEngine() {
  const steps = [
    {
      time: "04:00 DA MANHÃ",
      stage: "PASSO 1 • LEITURA DOS DIÁRIOS",
      title: "O robô varre o DJEN e os 91 tribunais enquanto você dorme",
      description:
        "Assim que os tribunais fecham os cadernos oficiais na madrugada, o LexRadar busca todas as publicações pelo seu número de OAB, nome ou CNPJ do cliente — sem precisar da sua senha do PJe nem de token A3.",
      spec: "Cobertura nacional: TJSP, TJRJ, TJMG, TRFs, TRTs (Trabalhista), STJ e STF via API oficial do CNJ.",
    },
    {
      time: "04:30 DA MANHÃ",
      stage: "PASSO 2 • LIMPEZA E TRADUÇÃO",
      title: "Corta o juridiquês inútil e destaca exatamente o que o juiz mandou fazer",
      description:
        "Chega de ler 80 linhas em caixa alta só para descobrir que era um ato meramente ordinatório. O sistema separa o que exige petição urgente e resume a ordem do juiz em duas linhas claras.",
      spec: "Filtro inteligente anti-duplicidade: se o tribunal republicar o mesmo despacho, você não recebe alarme falso.",
    },
    {
      time: "05:00 DA MANHÃ",
      stage: "PASSO 3 • CONTAGEM PELO CPC",
      title: "Calcula o prazo fatal descontando feriados e finais de semana",
      description:
        "Aplica automaticamente a regra do Código de Processo Civil: pula o dia da disponibilização (Art. 224 § 2º), marca a publicação no 1º dia útil seguinte, inicia a contagem no próximo dia útil e desconta feriados e o recesso de fim de ano.",
      spec: "Suporta prazos de 5 dias (Embargos), 8 dias (Trabalhista CLT), 15 dias (Contestação/Apelação/Réplica) e 30 dias.",
    },
    {
      time: "07:00 DA MANHÃ",
      stage: "PASSO 4 • ENTREGA NO WHATSAPP",
      title: "Você toma café já sabendo qual prazo vence e o que precisa peticionar",
      description:
        "Às 07h00 em ponto, o resumo chega organizado no seu WhatsApp (e no da sua sócia ou estagiário). Com 1 toque você copia o número do processo ou joga o prazo fatal na agenda.",
      spec: "E se não sair nada no seu nome? Você recebe o aviso de 'Nada Consta Hoje' às 07h para ficar 100% tranquilo.",
    },
  ];

  const comparisons = [
    {
      criterion: "Onde e que horas você recebe",
      legacy: "E-mail no meio da tarde (cai no spam ou exige abrir PDF pesado no computador)",
      lexradar: "No seu WhatsApp às 07h00 da manhã (pronto para ler no celular em 10 segundos)",
    },
    {
      criterion: "Como o texto vem escrito",
      legacy: "Um blocão confuso de 90 linhas em LETRA MAIÚSCULA sem destacar o comando do juiz",
      lexradar: "Ordem do juiz resumida em 2 linhas + partes + vara + número do processo copiável",
    },
    {
      criterion: "Cálculo do dia do vencimento",
      legacy: "Nenhum — você tem que contar nos dedos olhando o calendário e torcer para não esquecer feriado",
      lexradar: "Entrega a memória completa: quando saiu, quando começou a contar e o dia exato do Prazo Fatal",
    },
    {
      criterion: "Quando não há publicações no dia",
      legacy: "Silêncio total — você fica na dúvida se realmente não saiu nada ou se o e-mail falhou",
      lexradar: "Envia confirmação de 'Nenhuma publicação encontrada hoje' para você trabalhar em paz",
    },
  ];

  return (
    <section
      id="arquitetura"
      className="py-24 bg-[#12161F] text-[#F6F4EE] border-b border-[#252B3B] relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#F6F4EE] tracking-tight">
            Como o LexRadar Protege seu Escritório Enquanto Você Dorme
          </h2>
          <p className="text-[#9BA3B8] text-base sm:text-lg mt-3 leading-relaxed">
            Perder um único prazo de apelação ou contestação pode gerar processo de responsabilidade civil e destruir anos de reputação. Veja o que acontece toda madrugada antes do seu despertador tocar:
          </p>
        </div>

        {/* Cult UI TextureCardDark: 4-Stage Midnight Operational Pipeline */}
        <TextureCardDark className="mb-14">
          <div className="divide-y divide-[#252B3B]">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#1A202C]/50 transition-colors"
              >
                <div className="lg:col-span-3">
                  <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-emerald-400 tabular-nums">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{item.time}</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#8E96AA] uppercase tracking-wider mt-1">
                    {item.stage}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-[#F6F4EE] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9BA3B8] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="lg:col-span-4 bg-[#0D1017] border border-[#252B3B] rounded-xl p-4 font-mono text-xs text-[#C8CDD8] leading-relaxed">
                  <span className="text-emerald-400/90 block mb-1 uppercase text-[10px] tracking-wider font-bold">
                    Na Prática
                  </span>
                  {item.spec}
                </div>
              </div>
            ))}
          </div>
        </TextureCardDark>

        {/* Comparative Audit Matrix */}
        <TextureCardDark>
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#252B3B]">
              <div>
                <h3 className="text-xl font-serif font-semibold text-[#F6F4EE]">
                  Recorte Antigo por E-mail vs. LexRadar no WhatsApp
                </h3>
                <p className="text-sm text-[#9BA3B8] mt-1">
                  Compare a rotina de quem ainda abre boletim de recorte em PDF com quem recebe tudo pronto às 7h da manhã.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-400/20 px-3 py-1.5 rounded-lg shrink-0">
                <ShieldAlert className="w-4 h-4" />
                Zero Risco de Esquecer Prazo no E-mail
              </span>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#252B3B] text-[11px] font-mono uppercase tracking-wider text-[#8E96AA]">
                    <th className="py-3.5 pr-4 w-1/4">No Dia a Dia</th>
                    <th className="py-3.5 px-4 w-[37.5%]">Recorte Comum por E-mail</th>
                    <th className="py-3.5 pl-4 w-[37.5%] text-emerald-400">LexRadar no WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#252B3B]/70 text-sm">
                  {comparisons.map((row, i) => (
                    <tr key={i}>
                      <td className="py-4 pr-4 font-medium text-[#F6F4EE]">
                        {row.criterion}
                      </td>
                      <td className="py-4 px-4 text-[#9BA3B8]">
                        <div className="flex items-start gap-2">
                          <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <span>{row.legacy}</span>
                        </div>
                      </td>
                      <td className="py-4 pl-4 text-[#F6F4EE] font-medium">
                        <div className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{row.lexradar}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TextureCardDark>
      </div>
    </section>
  );
}
