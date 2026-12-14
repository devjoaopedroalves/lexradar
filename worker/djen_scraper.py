"""
LexRadar - Motor de Ingestão e Monitoramento de Publicações Oficiais
Alvo: DJEN (Diário de Justiça Eletrônico Nacional) & CNJ DataJud API
Linguagem: Python 3.10+
"""

import json
import re
import os
import sys
import datetime
from typing import List, Dict, Any, Optional

try:
    import urllib.request
    import urllib.parse
except ImportError:
    pass

# Exemplo de Endpoint público do DJEN / CNJ Comunicações Processuais
DJEN_API_BASE = "https://comunicaapi.pje.jus.br/api/v1/comunicacao"

# Headers padrão simulando cliente oficial
DEFAULT_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
    "Accept-Language": "pt-BR,pt;q=0.9",
}


def consultar_comunicacoes_oab(
    numero_oab: str,
    uf_oab: str,
    data_inicio: Optional[str] = None,
    data_fim: Optional[str] = None,
) -> List[Dict[str, Any]]:
    """
    Consulta publicações diretamente no motor do DJEN / ComunicaAPI do CNJ.
    Formato OAB: '382910', UF: 'SP'
    Data: YYYY-MM-DD
    """
    if not data_inicio:
        hoje = datetime.date.today()
        data_inicio = hoje.strftime("%Y-%m-%d")
        data_fim = hoje.strftime("%Y-%m-%d")

    params = {
        "numeroOab": re.sub(r"\D", "", numero_oab),
        "ufOab": uf_oab.upper(),
        "dataDisponibilizacaoInicio": data_inicio,
        "dataDisponibilizacaoFim": data_fim,
        "pagina": 1,
        "itensPorPagina": 20,
    }

    url = f"{DJEN_API_BASE}?{urllib.parse.urlencode(params)}"
    print(f"[*] Consultando DJEN API: {url}")

    req = urllib.request.Request(url, headers=DEFAULT_HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status == 200:
                data = json.loads(resp.read().decode("utf-8"))
                itens = data.get("items", [])
                print(f"[+] {len(itens)} comunicações localizadas.")
                return itens
            else:
                print(f"[-] Erro HTTP {resp.status}")
                return []
    except Exception as e:
        print(f"[!] Falha na consulta direta: {e}")
        # Retorna amostra estruturada para testes locais caso a rede do CNJ exija token
        return get_mock_sample(numero_oab, uf_oab)


def extrair_dados_juridicos(texto_bruto: str) -> Dict[str, Any]:
    """
    Extrai processo, vara e calcula prazo provável.
    """
    proc_match = re.search(r"\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}", texto_bruto)
    proc_num = proc_match.group(0) if proc_match else "0000000-00.0000.0.00.0000"

    prazo_dias = 15
    if re.search(r"embargos|5\s*dias|cinco\s*dias", texto_bruto, re.I):
        prazo_dias = 5
    elif re.search(r"manifeste|laudo|pericial", texto_bruto, re.I):
        prazo_dias = 15

    return {
        "processo": proc_num,
        "prazo_dias_uteis": prazo_dias,
        "texto_resumo": texto_bruto[:250].strip() + "...",
    }


def formatar_alerta_whatsapp(comunicacao: Dict[str, Any]) -> str:
    """
    Gera o payload exato para envio via Evolution API ou Baileys.
    """
    proc = comunicacao.get("numero_processo", "Não identificado")
    orgao = comunicacao.get("nomeOrgao", "Tribunal de Justiça")
    texto = comunicacao.get("texto", "")
    dados = extrair_dados_juridicos(texto)

    msg = f"""⚖️ *LexRadar — Alerta de Publicação*
📍 *{orgao}*

📄 *Processo:* `{proc}`
⏳ *Prazo Legal Sugerido:* {dados['prazo_dias_uteis']} dias úteis (CPC/2015)

📋 *TEOR DO DESPACHO:*
_{dados['texto_resumo']}_

🔗 Acesse a íntegra no painel LexRadar."""
    return msg


def get_mock_sample(numero_oab: str, uf_oab: str) -> List[Dict[str, Any]]:
    return [
        {
            "id": 984123,
            "numero_processo": "1042312-88.2024.8.26.0100",
            "nomeOrgao": "TJSP - 12ª Vara Cível da Comarca da Capital",
            "dataDisponibilizacao": datetime.date.today().strftime("%Y-%m-%d"),
            "texto": f"Vistos. Manifeste-se o autor, em réplica, sobre a contestação e documentos juntados, no prazo legal de 15 (quinze) dias. Advogado: OAB/{uf_oab} {numero_oab}.",
        }
    ]


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    oab_teste = sys.argv[1] if len(sys.argv) > 1 else "382910"
    uf_teste = sys.argv[2] if len(sys.argv) > 2 else "SP"

    print(f"=== LexRadar Scraper Worker ===")
    print(f"Target: OAB/{uf_teste} {oab_teste}\n")

    comunicacoes = consultar_comunicacoes_oab(oab_teste, uf_teste)
    for c in comunicacoes:
        alerta = formatar_alerta_whatsapp(c)
        print("--- DISPARO FORMATADO ---")
        print(alerta)
        print("-------------------------\n")
