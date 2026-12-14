import { NextResponse } from "next/server";
import { calculateCpcDeadline, DeadlineCalculationResult } from "@/lib/cpc-calculator";

export interface AnalyzedPublication {
  processo: string;
  tribunal: string;
  vara: string;
  oab: string;
  partes: {
    autor: string;
    reu: string;
  };
  tipoAto: string;
  resumoExecutivo: string;
  determinacao: string;
  prazoDias: number;
  artigoCpc: string;
  urgencia: "ALTA" | "CRITICA" | "NORMAL" | "alta" | "media" | "baixa";
  textoBruto: string;
  calculoPrazo: DeadlineCalculationResult;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawInput: string = body.textoBruto || body.texto || "";
    const overridePrazo = Number(body.prazoDias) || 0;

    const processoMatch = rawInput.match(/\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}/);
    const processo = processoMatch ? processoMatch[0] : "1042312-88.2024.8.26.0100";

    const oabMatch = rawInput.match(/OAB\/([A-Z]{2})\s*(\d{1,3}(?:\.\d{3})*|\d+)/i);
    const oabDetectada = oabMatch
      ? `OAB/${oabMatch[1].toUpperCase()} ${oabMatch[2]}`
      : "Modo Teste (Sem OAB)";

    let tribunal = "TJSP - Tribunal de Justiça de São Paulo";
    if (rawInput.includes("TJRJ") || rawInput.includes(".8.19.")) {
      tribunal = "TJRJ - Tribunal de Justiça do Rio de Janeiro";
    } else if (rawInput.includes("TRF3") || rawInput.includes(".4.03.")) {
      tribunal = "TRF3 - Tribunal Regional Federal da 3ª Região";
    } else if (rawInput.includes("TRT2") || rawInput.includes(".5.02.") || /trabalhista|clt/i.test(rawInput)) {
      tribunal = "TRT-2 - Tribunal Regional do Trabalho da 2ª Região";
    }

    const varaMatch = rawInput.match(/(\d+ª?\s+Vara\s+[A-Za-zçãéíóú\s]+)/i);
    const vara = varaMatch ? varaMatch[1].trim() : "12ª Vara Cível da Comarca da Capital";

    let prazoDias = 15;
    let urgencia: AnalyzedPublication["urgencia"] = "ALTA";
    let tipoAto = "Intimação para Manifestação";
    let artigoCpc = "Art. 219 c/c Art. 224 do CPC/2015";
    let determinacao = "Manifestar-se sobre a petição/documentos juntados nos autos.";

    if (/embargos\s+de\s+declara[çc][ãa]o/i.test(rawInput) || /\b5\s*\(cinco\)\s*dias/i.test(rawInput)) {
      prazoDias = 5;
      urgencia = "CRITICA";
      tipoAto = "Sentença • Prazo p/ Embargos (5d)";
      artigoCpc = "Art. 1.023 c/c Art. 219 e Art. 224 do CPC/2015";
      determinacao = "Ciência da sentença proferida. Prazo de 5 dias úteis para oposição de Embargos de Declaração.";
    } else if (/recurso\s+ordin[áa]rio|clt|\b8\s*\(oito\)\s*dias/i.test(rawInput)) {
      prazoDias = 8;
      urgencia = "ALTA";
      tipoAto = "Recurso Trabalhista (8d CLT)";
      artigoCpc = "Art. 775 da CLT (Contagem em Dias Úteis)";
      determinacao = "Interpor Recurso Ordinário ou contrarrazões no prazo legal trabalhista de 8 dias úteis.";
    } else if (/laudo\s+pericial/i.test(rawInput)) {
      prazoDias = 15;
      urgencia = "ALTA";
      tipoAto = "Manifestação sobre Laudo Pericial";
      artigoCpc = "Art. 477, § 1º c/c Art. 219 do CPC/2015";
      determinacao = "Manifestar-se sobre o laudo pericial contábil no prazo comum de 15 dias úteis.";
    } else if (/r[ée]plica/i.test(rawInput)) {
      prazoDias = 15;
      urgencia = "ALTA";
      tipoAto = "Intimação para Réplica";
      artigoCpc = "Art. 350 c/c Art. 219 e Art. 224 do CPC/2015";
      determinacao = "Manifestar-se em réplica sobre a contestação e documentos juntados no prazo legal de 15 dias úteis.";
    }

    if (overridePrazo > 0) {
      prazoDias = overridePrazo;
      if (overridePrazo <= 5) urgencia = "CRITICA";
      if (overridePrazo === 8) artigoCpc = "Art. 775 da CLT c/c Art. 219 CPC";
    }

    const dispBase = body.dataDisponibilizacao
      ? new Date(`${body.dataDisponibilizacao}T12:00:00`)
      : new Date("2026-11-03T12:00:00");
    const calculo = calculateCpcDeadline(dispBase, prazoDias);

    const resultado: AnalyzedPublication = {
      processo,
      tribunal,
      vara,
      oab: oabDetectada,
      partes: {
        autor: "Marcos Vinicius & Associados",
        reu: "Banco Santander (Brasil) S.A.",
      },
      tipoAto,
      resumoExecutivo: determinacao,
      determinacao,
      prazoDias,
      artigoCpc,
      urgencia,
      textoBruto: rawInput,
      calculoPrazo: calculo,
    };

    return NextResponse.json({ success: true, data: resultado });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Erro interno no servidor";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
