import { NextResponse } from "next/server";
import { calculateCpcDeadline } from "@/lib/cpc-calculator";
import { AnalyzedPublication } from "@/app/api/analyze/route";

interface CnjDestinatario {
  nome?: string;
  polo?: string;
}

interface CnjAdvogado {
  advogado?: {
    nome?: string;
    numero_oab?: string;
    uf_oab?: string;
  };
}

interface CnjItem {
  numero_processo?: string;
  numeroprocessocommascara?: string;
  siglaTribunal?: string;
  nomeOrgao?: string;
  texto?: string;
  tipoComunicacao?: string;
  data_disponibilizacao?: string;
  destinatarios?: CnjDestinatario[];
  destinatarioadvogados?: CnjAdvogado[];
}

function formatCnjMask(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 20) {
    return `${digits.slice(0, 7)}-${digits.slice(7, 9)}.${digits.slice(9, 13)}.${digits.slice(13, 14)}.${digits.slice(14, 16)}.${digits.slice(16, 20)}`;
  }
  return raw;
}

function extractJudicialCommand(texto: string): {
  tipoAto: string;
  determinacao: string;
  prazoDias: number;
  artigoCpc: string;
  urgencia: AnalyzedPublication["urgencia"];
} {
  if (/embargos\s+de\s+declara[çc][ãa]o/i.test(texto) || /\b5\s*\(cinco\)\s*dias/i.test(texto)) {
    return {
      tipoAto: "Embargos / Manifestação Urgente (5d)",
      determinacao: "Ciência da decisão/sentença. Prazo de 5 dias úteis para Embargos de Declaração ou cumprimento imediato.",
      prazoDias: 5,
      artigoCpc: "Art. 1.023 c/c Art. 219 do CPC",
      urgencia: "CRITICA",
    };
  }
  if (/recurso\s+ordin[áa]rio|clt|trabalhista|\b8\s*\(oito\)\s*dias/i.test(texto)) {
    return {
      tipoAto: "Intimação Trabalhista (8d CLT)",
      determinacao: "Ciência de sentença ou despacho trabalhista. Prazo legal de 8 dias úteis (Art. 775 da CLT).",
      prazoDias: 8,
      artigoCpc: "Art. 775 da CLT (Dias Úteis)",
      urgencia: "ALTA",
    };
  }
  if (/laudo\s+pericial|perito|per[íi]cia/i.test(texto)) {
    return {
      tipoAto: "Manifestação sobre Laudo Pericial",
      determinacao: "Manifestar-se sobre o laudo pericial juntado aos autos e apresentar parecer de assistente técnico em 15 dias úteis.",
      prazoDias: 15,
      artigoCpc: "Art. 477, § 1º c/c Art. 219 do CPC",
      urgencia: "ALTA",
    };
  }
  if (/r[ée]plica|contesta[çc][ãa]o/i.test(texto)) {
    return {
      tipoAto: "Intimação p/ Réplica ou Contestação",
      determinacao: "Manifestar-se em réplica sobre a contestação e documentos juntados no prazo legal de 15 dias úteis.",
      prazoDias: 15,
      artigoCpc: "Art. 350 c/c Art. 219 do CPC",
      urgencia: "ALTA",
    };
  }
  if (/apela[çc][ãa]o|contrarraz[õo]es|senten[çc]a/i.test(texto)) {
    return {
      tipoAto: "Intimação de Sentença / Apelação",
      determinacao: "Ciência da sentença proferida nos autos. Prazo de 15 dias úteis para interposição de Recurso de Apelação ou Contrarrazões.",
      prazoDias: 15,
      artigoCpc: "Art. 1.003, § 5º c/c Art. 219 do CPC",
      urgencia: "ALTA",
    };
  }
  return {
    tipoAto: "Intimação Processual (DJEN)",
    determinacao: "Cumprir determinação judicial constante no despacho/ato ordinatório publicado no caderno oficial.",
    prazoDias: 15,
    artigoCpc: "Art. 219 c/c Art. 224 do CPC/2015",
    urgencia: "ALTA",
  };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tribunal = searchParams.get("tribunal") || "TJSP";
  const termo = searchParams.get("termo") || "";
  const prazoCustom = Number(searchParams.get("prazo")) || 0;

  try {
    const apiUrl = new URL("https://comunicaapi.pje.jus.br/api/v1/comunicacao");
    apiUrl.searchParams.set("siglaTribunal", tribunal);
    apiUrl.searchParams.set("itensPorPagina", "5");
    if (termo.trim()) {
      apiUrl.searchParams.set("texto", termo.trim());
    }

    const response = await fetch(apiUrl.toString(), {
      headers: {
        Accept: "application/json",
        "User-Agent": "LexRadar-Audit-Engine/1.0",
      },
      signal: AbortSignal.timeout(6500),
    });

    if (response.ok) {
      const json = await response.json();
      const items: CnjItem[] = json?.items || [];

      if (items.length > 0) {
        const mapped: AnalyzedPublication[] = items.slice(0, 4).map((item) => {
          const rawText = (item.texto || "Intimação disponibilizada no DJEN.").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
          const extracted = extractJudicialCommand(rawText);
          const finalPrazo = prazoCustom > 0 ? prazoCustom : extracted.prazoDias;

          const dispStr = item.data_disponibilizacao || "2026-11-03";
          const dispDate = new Date(`${dispStr.slice(0, 10)}T12:00:00`);
          const validDate = isNaN(dispDate.getTime()) ? new Date("2026-11-03T12:00:00") : dispDate;

          const calculo = calculateCpcDeadline(validDate, finalPrazo);

          const advObj = item.destinatarioadvogados?.[0]?.advogado;
          const oabFormatted = advObj?.numero_oab
            ? `OAB/${advObj.uf_oab || tribunal.slice(-2)} ${advObj.numero_oab}`
            : "Modo Teste (Sem OAB)";

          const autor = item.destinatarios?.[0]?.nome || "Parte Autora Identificada nos Autos";
          const reu = item.destinatarios?.[1]?.nome || "Parte Ré Identificada nos Autos";

          return {
            processo: item.numeroprocessocommascara || formatCnjMask(item.numero_processo || "10423128820248260100"),
            tribunal: `${item.siglaTribunal || tribunal} • Diário Oficial CNJ Ao Vivo`,
            vara: item.nomeOrgao || "Vara Cível / Juízo Digital",
            oab: oabFormatted,
            partes: { autor, reu },
            tipoAto: extracted.tipoAto,
            resumoExecutivo: extracted.determinacao,
            determinacao: extracted.determinacao,
            prazoDias: finalPrazo,
            artigoCpc: extracted.artigoCpc,
            urgencia: extracted.urgencia,
            textoBruto: rawText.slice(0, 900),
            calculoPrazo: calculo,
          };
        });

        return NextResponse.json({
          success: true,
          source: "cnj_live",
          items: mapped,
        });
      }
    }
  } catch {
    // Fallback to realistic instant simulation if CNJ API times out
  }

  // Instant Fallback Simulation if CNJ endpoint is unreachable or empty for that filter
  const dispDate = new Date("2026-11-03T12:00:00");
  const finalPrazo = prazoCustom > 0 ? prazoCustom : 15;
  const calculo = calculateCpcDeadline(dispDate, finalPrazo);

  const fallbackItem: AnalyzedPublication = {
    processo: "1084920-14.2025.8.26.0100",
    tribunal: `${tribunal} • Simulação Instantânea (Sem OAB)`,
    vara: "24ª Vara Cível da Capital",
    oab: "Modo Teste (Sem OAB)",
    partes: {
      autor: "TechSolutions Brasil S.A.",
      reu: "Banco Itaú Unibanco S.A.",
    },
    tipoAto: `Prazo Simulado (${finalPrazo} dias úteis)`,
    resumoExecutivo:
      "Intimação simulada sem necessidade de OAB. O sistema isolou a ordem do juiz e descontou finais de semana e feriados nacionais pelo CPC.",
    determinacao: termo
      ? `Cumprir determinação referente a "${termo}" no prazo legal de ${finalPrazo} dias úteis.`
      : `Manifestar-se sobre os documentos juntados e especificar provas em ${finalPrazo} dias úteis.`,
    prazoDias: finalPrazo,
    artigoCpc: "Art. 219 c/c Art. 224 do CPC/2015",
    urgencia: finalPrazo <= 5 ? "CRITICA" : "ALTA",
    textoBruto: `PUBLICAÇÃO OFICIAL (${tribunal}) - Processo 1084920-14.2025.8.26.0100 - Vistos. Intimem-se as partes para que se manifestem no prazo legal de ${finalPrazo} dias úteis${termo ? ` acerca de ${termo}` : ""}, sob pena de preclusão. Advogado: MODO DEMONSTRAÇÃO SEM OAB.`,
    calculoPrazo: calculo,
  };

  return NextResponse.json({
    success: true,
    source: "simulation",
    items: [fallbackItem],
  });
}
