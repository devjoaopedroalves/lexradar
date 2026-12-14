"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { TextureCardStyled } from "@/components/ui/texture-card";

const FAQS = [
  {
    q: "Preciso entregar meu token A3 ou senha do PJe/e-SAJ para o LexRadar?",
    a: "Não. O LexRadar jamais solicita sua senha de tribunal ou certificado digital. Toda a captura é realizada diretamente nas bases públicas oficiais do Diário de Justiça Eletrônico Nacional (DJEN / CNJ) e nos cadernos oficiais estaduais, federais e trabalhistas por meio do seu número de OAB.",
  },
  {
    q: "Como o motor de cálculo aplica os artigos 219, 220 e 224 do CPC/2015?",
    a: "Seguimos estritamente a regra processual: o dia da disponibilização no diário eletrônico não é computado (Art. 224, § 2º). Considera-se como data da publicação o primeiro dia útil seguinte, e o início do prazo ocorre no primeiro dia útil subsequente à publicação (Art. 224, § 3º). A partir daí, contamos exclusivamente os dias úteis forenses (Art. 219), descontando finais de semana, feriados nacionais, feriados estaduais cadastrados e o recesso forense de 20 de dezembro a 20 de janeiro (Art. 220).",
  },
  {
    q: "O que acontece nos dias em que não houver nenhuma publicação no meu nome?",
    a: "Para que você nunca fique na dúvida se o robô rodou ou se realmente não houve intimação, às 07h00 da manhã enviamos a Certidão Negativa de Expediente no seu WhatsApp: 'Bom dia, Dr(a). Varredura concluída às 04:00 BRT no DJEN e 91 tribunais. Nenhuma publicação localizada hoje para a OAB informada.'",
  },
  {
    q: "O LexRadar atende processos Trabalhistas (CLT) e Juizados Especiais?",
    a: "Sim. O DEJT (Diário Eletrônico da Justiça do Trabalho) é integralmente monitorado na mesma varredura da madrugada, aplicando a contagem de 8 dias úteis para Recursos Ordinários (Art. 775 da CLT). Para Juizados Especiais Cíveis (Lei 9.099/95), o cálculo também é realizado em dias úteis conforme o Art. 12-A.",
  },
  {
    q: "Posso cadastrar o WhatsApp da minha sócia ou do estagiário junto com o meu?",
    a: "Sim. No plano Banca & Sociedade você cadastra múltiplos destinatários de WhatsApp. Assim que o alerta é disparado às 07h00, tanto o titular da OAB quanto a equipe de controladoria recebem a intimação simultaneamente.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#EDE9DF]/60 border-b border-[#DCD6C8] relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#12151C] tracking-tight">
            Perguntas Frequentes de Controladoria
          </h2>
          <p className="text-[#525866] text-base mt-2">
            Esclarecimentos técnicos sobre segurança, contagem de prazos e cobertura dos diários oficiais.
          </p>
        </div>

        <TextureCardStyled>
          <div className="divide-y divide-[#E2DDD2]">
            {FAQS.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between text-left gap-4 group"
                  >
                    <span className="text-base font-serif font-semibold text-[#12151C] group-hover:text-[#0D4A38] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#525866] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0D4A38]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-3 text-sm text-[#525866] leading-relaxed pr-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TextureCardStyled>
      </div>
    </section>
  );
}
