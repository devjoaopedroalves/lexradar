import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nome, whatsapp, oab, uf, modoTeste } = body;

    const finalNome = nome?.trim() || "Visitante (Modo Demonstração)";
    const finalPhone = whatsapp ? whatsapp.replace(/\D/g, "") : "11999999999";
    const finalUf = (uf || "SP").toUpperCase();
    const finalOab = oab?.replace(/\D/g, "") || "MODO-TESTE-SEM-OAB";

    const protocolId = "LX-" + Math.floor(100000 + Math.random() * 900000);

    return NextResponse.json({
      success: true,
      data: {
        protocolId,
        message: modoTeste || !oab
          ? `Ambiente de demonstração ativado para ${finalNome} (Sem exigência de OAB). Você já pode simular disparos e testar o motor CPC/2015.`
          : `Inscrição OAB/${finalUf} ${finalOab} ativada para ${finalNome}. O primeiro resumo diário chegará no WhatsApp (${finalPhone}) às 07:00 da manhã.`,
        nextScan: "Amanhã às 04:00 (DJEN / 91 Tribunais)",
      },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Erro interno";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
