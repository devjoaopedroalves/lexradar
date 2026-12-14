"use client";

import React from "react";
import { Scale } from "lucide-react";
import { Link001, Link002 } from "@/components/ui/skiper40";

export default function Footer() {
  return (
    <footer className="bg-[#12161F] text-[#9BA3B8] border-t border-[#252B3B] py-14 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#252B3B]">
          {/* Col 1: Brand & Statutory Notice (6 cols) */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#0D4A38] border border-emerald-500/30 flex items-center justify-center">
                <Scale className="w-4 h-4 text-[#F6F4EE]" />
              </div>
              <span className="text-lg font-serif font-bold text-[#F6F4EE]">
                LexRadar Controladoria Forense
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#9BA3B8] max-w-md leading-relaxed">
              Sistema automatizado de varredura no Diário de Justiça Eletrônico Nacional (DJEN / CNJ), isolamento de determinações judiciais e auditoria de prazos processuais pelo CPC/2015.
            </p>
            <div className="text-[11px] font-mono text-[#68728A] pt-1">
              CONFORMIDADE INTEGRAL: ARTS. 219, 220 E 224 DA LEI Nº 13.105/2015
            </div>
          </div>

          {/* Col 2: Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-2.5 text-xs">
            <div className="font-mono uppercase tracking-wider text-[#F6F4EE] font-bold mb-3">
              Seções do Dossiê
            </div>
            <div>
              <Link002 href="#demonstracao" className="text-[#9BA3B8] hover:text-[#F6F4EE]">
                Bancada DJEN Ao Vivo
              </Link002>
            </div>
            <div>
              <Link002 href="#arquitetura" className="text-[#9BA3B8] hover:text-[#F6F4EE]">
                Pipeline da Madrugada
              </Link002>
            </div>
            <div>
              <Link002 href="#precos" className="text-[#9BA3B8] hover:text-[#F6F4EE]">
                Planos por Inscrição OAB
              </Link002>
            </div>
            <div>
              <Link002 href="#faq" className="text-[#9BA3B8] hover:text-[#F6F4EE]">
                Perguntas de Controladoria
              </Link002>
            </div>
          </div>

          {/* Col 3: Official Gazette Sources (3 cols) */}
          <div className="md:col-span-3 space-y-2.5 text-xs">
            <div className="font-mono uppercase tracking-wider text-[#F6F4EE] font-bold mb-3">
              Fontes Oficiais Auditadas
            </div>
            <div>
              <Link001
                href="https://comunica.pje.jus.br/"
                className="text-[#9BA3B8] hover:text-[#F6F4EE]"
              >
                Portal Comunica PJe / DJEN CNJ
              </Link001>
            </div>
            <div>
              <Link001
                href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm"
                className="text-[#9BA3B8] hover:text-[#F6F4EE]"
              >
                Código de Processo Civil (Lei 13.105)
              </Link001>
            </div>
            <div className="text-[11px] font-mono text-emerald-400/90 pt-2">
              • Status dos 91 Tribunais: Operacional
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#68728A] gap-4">
          <span>
            © {new Date().getFullYear()} LexRadar Tecnologia Jurídica Ltda. Todos os direitos reservados.
          </span>
          <span>
            Nota: O cálculo automatizado é ferramenta de apoio à controladoria e não substitui a conferência nos autos eletrônicos.
          </span>
        </div>
      </div>
    </footer>
  );
}
