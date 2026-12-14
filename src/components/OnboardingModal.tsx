"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { TextureCardStyled } from "@/components/ui/texture-card";
import { TextureButton } from "@/components/ui/texture-button";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOab?: string;
}

const UFS = [
  "SP", "RJ", "MG", "RS", "PR", "SC", "BA", "DF", "GO", "PE", "CE", "ES",
  "MT", "MS", "PA", "AM", "MA", "PB", "RN", "AL", "SE", "PI", "TO", "RO", "AC", "AP", "RR",
];

export default function OnboardingModal({
  isOpen,
  onClose,
  initialOab = "",
}: OnboardingModalProps) {
  const [nome, setNome] = useState("");
  const [oab, setOab] = useState("");
  const [uf, setUf] = useState("SP");
  const [whatsapp, setWhatsapp] = useState("");
  const [semOab, setSemOab] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState<{
    protocolId: string;
    message: string;
    nextScan: string;
  } | null>(null);

  useEffect(() => {
    if (initialOab) {
      const clean = initialOab.toUpperCase().trim();
      const parts = clean.split("/");
      if (parts.length === 2) {
        setOab(parts[0].replace(/\D/g, ""));
        if (UFS.includes(parts[1])) setUf(parts[1]);
      } else {
        setOab(clean.replace(/\D/g, ""));
      }
    }
  }, [initialOab]);

  if (!isOpen) return null;

  const handleFillDemoWithoutOab = () => {
    setSemOab(true);
    setNome("Visitante (Modo Teste Sem OAB)");
    setOab("");
    setWhatsapp("(11) 99999-0000");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome || "Visitante (Modo Demonstração)",
          oab: semOab ? "" : oab,
          uf,
          whatsapp: whatsapp || "11999990000",
          modoTeste: semOab || !oab,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || "Não foi possível registrar. Verifique os dados.");
      } else {
        setSuccessData(json.data);
      }
    } catch {
      setError("Falha de comunicação com o servidor. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSuccessData(null);
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12161F]/75 backdrop-blur-sm">
      <div className="w-full max-w-lg relative">
        <TextureCardStyled>
          <div className="p-6 sm:p-8 relative">
            <button
              onClick={handleResetAndClose}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-[#525866] hover:text-[#12151C] hover:bg-[#EDE9DF] transition-colors cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="w-4 h-4" />
            </button>

            {!successData ? (
              <>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0D4A38] flex items-center justify-center text-[#F6F4EE]">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#0D4A38] font-bold block">
                      Teste Grátis por 15 Dias • Sem Cartão
                    </span>
                    <h3 className="text-xl font-serif font-semibold text-[#12151C]">
                      Ativar Alertas às 07h no WhatsApp
                    </h3>
                  </div>
                </div>

                {/* 1-Click Test Without OAB Button */}
                <div className="mb-5 p-3 rounded-xl bg-[#EDE9DF] border border-[#DCD6C8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs text-[#12151C]">
                    <strong>Não tem OAB agora?</strong> Ative o modo demonstração com 1 clique:
                  </div>
                  <button
                    type="button"
                    onClick={handleFillDemoWithoutOab}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D4A38] text-[#F6F4EE] text-xs font-mono font-bold hover:bg-[#09382a] transition-colors shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Preencher Teste Sem OAB</span>
                  </button>
                </div>

                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-[#A62B1F]/10 border border-[#A62B1F]/30 text-xs font-mono text-[#A62B1F]">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                      Seu Nome ou Escritório
                    </label>
                    <input
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex: Dr. Marcos Silva ou Visitante"
                      className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3.5 py-2.5 text-sm text-[#12151C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                        OAB <span className="text-[#525866] font-normal">(Opcional p/ Teste)</span>
                      </label>
                      <input
                        type="text"
                        value={oab}
                        onChange={(e) => {
                          setOab(e.target.value);
                          if (e.target.value) setSemOab(false);
                        }}
                        placeholder="Deixe vazio p/ testar sem OAB"
                        className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3.5 py-2.5 text-sm font-mono text-[#12151C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                        Estado
                      </label>
                      <select
                        value={uf}
                        onChange={(e) => setUf(e.target.value)}
                        className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3 py-2.5 text-sm font-mono text-[#12151C] focus:outline-none"
                      >
                        {UFS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#12151C] font-bold mb-1.5">
                      Seu WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="(11) 99999-9999"
                      className="w-full bg-[#F6F4EE] border border-[#CFC8B8] focus:border-[#0D4A38] rounded-lg px-3.5 py-2.5 text-sm font-mono text-[#12151C] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <TextureButton
                      type="submit"
                      variant="chancery"
                      size="lg"
                      className="w-full"
                      disabled={loading}
                    >
                      <span>
                        {loading ? "Ativando..." : "Confirmar e Testar Agora"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </TextureButton>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[#525866] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0D4A38]" />
                    <span>Sem cartão de crédito • Cancele quando quiser</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-4 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#0D4A38]/15 border border-[#0D4A38]/30 text-[#0D4A38] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#0D4A38] font-bold">
                    Protocolo #{successData.protocolId}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-[#12151C] mt-1">
                    {oab ? `OAB/${uf} ${oab} Ativada` : "Modo Demonstração Ativado!"}
                  </h3>
                </div>

                <p className="text-sm text-[#525866] leading-relaxed">
                  {successData.message}
                </p>

                <div className="bg-[#F6F4EE] border border-[#DCD6C8] rounded-xl p-4 text-left font-mono text-xs space-y-1.5 text-[#12151C]">
                  <div className="flex justify-between">
                    <span className="text-[#525866]">Próxima Leitura dos Diários:</span>
                    <span className="font-bold">{successData.nextScan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525866]">Disparo no WhatsApp:</span>
                    <span className="font-bold text-[#0D4A38]">07:00 da manhã</span>
                  </div>
                </div>

                <TextureButton
                  variant="primary"
                  size="default"
                  className="w-full"
                  onClick={handleResetAndClose}
                >
                  <span>Fechar e Continuar Testando</span>
                </TextureButton>
              </div>
            )}
          </div>
        </TextureCardStyled>
      </div>
    </div>
  );
}
