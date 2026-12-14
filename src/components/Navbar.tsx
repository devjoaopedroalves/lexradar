"use client";

import React from "react";
import { Scale, ArrowRight, Radio } from "lucide-react";
import { Link002 } from "@/components/ui/skiper40";
import { TextureButton } from "@/components/ui/texture-button";

interface NavbarProps {
  onOpenTrial: () => void;
}

export default function Navbar({ onOpenTrial }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Official Gazette Synchronization Ledger Bar */}
      <div className="bg-[#12161F] text-[#F6F4EE]/90 border-b border-[#252B3B] px-4 py-1.5 text-[11px] font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Radio className="w-3 h-3 animate-pulse" />
              DIÁRIOS OFICIAIS SINCRONIZADOS
            </span>
            <span className="text-[#8E96AA] hidden sm:inline">•</span>
            <span className="text-[#C8CDD8] hidden sm:inline tabular-nums">
              LEITURA ÀS 04:00 • ENTREGA NO WHATSAPP ÀS 07:00
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#8E96AA] tabular-nums">
            <span>CÁLCULO AUTOMÁTICO CPC/2015</span>
            <span className="hidden md:inline text-emerald-400/90">MODO TESTE SEM OAB LIBERADO</span>
          </div>
        </div>
      </div>

      {/* Main Dossier Navigation */}
      <div className="w-full bg-[#F6F4EE]/95 backdrop-blur-md border-b border-[#DCD6C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Emblem */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-lg bg-[#0D4A38] border border-[#07291f] flex items-center justify-center shadow-sm">
              <Scale className="w-4 h-4 text-[#F6F4EE]" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-serif font-bold tracking-tight text-[#12151C] leading-none">
                LexRadar
              </span>
              <span className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#525866] mt-1">
                Intimações & Prazos no WhatsApp
              </span>
            </div>
          </a>

          {/* Navigation Links powered by @skiper-ui/skiper40 */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-medium text-[#525866]">
            <Link002 href="#demonstracao" className="text-[#12151C]/80 hover:text-[#12151C] font-medium">
              Testar Sem OAB (Ao Vivo)
            </Link002>
            <Link002 href="#arquitetura" className="text-[#12151C]/80 hover:text-[#12151C] font-medium">
              Como Funciona
            </Link002>
            <Link002 href="#precos" className="text-[#12151C]/80 hover:text-[#12151C] font-medium">
              Planos e Preços
            </Link002>
            <Link002 href="#faq" className="text-[#12151C]/80 hover:text-[#12151C] font-medium">
              Dúvidas
            </Link002>
          </nav>

          {/* CTA powered by Cult UI TextureButton */}
          <div className="flex items-center space-x-3">
            <TextureButton
              variant="chancery"
              size="sm"
              onClick={onOpenTrial}
            >
              <span>Testar 15 Dias Grátis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </TextureButton>
          </div>
        </div>
      </div>
    </header>
  );
}
