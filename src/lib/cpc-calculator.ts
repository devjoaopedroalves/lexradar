/**
 * Calculadora de Prazos Processuais conforme o CPC/2015
 * - Art. 219 do CPC: Contagem apenas em dias úteis
 * - Art. 224 do CPC: Exclui o dia do começo e inclui o do vencimento
 * - Art. 220 do CPC: Suspensão de prazos no recesso forense (20/dez a 20/jan)
 */

export interface Holiday {
  date: string; // YYYY-MM-DD
  name: string;
}

export const NATIONAL_HOLIDAYS_2026: Holiday[] = [
  { date: "2026-01-01", name: "Confraternização Universal" },
  { date: "2026-02-16", name: "Carnaval (Segunda-feira)" },
  { date: "2026-02-17", name: "Carnaval (Terça-feira)" },
  { date: "2026-02-18", name: "Quarta-feira de Cinzas" },
  { date: "2026-04-01", name: "Quarta-feira Santa (Feriado Regimental)" },
  { date: "2026-04-02", name: "Quinta-feira Santa" },
  { date: "2026-04-03", name: "Sexta-feira da Paixão" },
  { date: "2026-04-21", name: "Tiradentes" },
  { date: "2026-05-01", name: "Dia Mundial do Trabalho" },
  { date: "2026-06-04", name: "Corpus Christi" },
  { date: "2026-08-11", name: "Dia da Criação dos Cursos Jurídicos" },
  { date: "2026-09-07", name: "Independência do Brasil" },
  { date: "2026-10-12", name: "Nossa Senhora Aparecida" },
  { date: "2026-10-28", name: "Dia do Servidor Público" },
  { date: "2026-11-02", name: "Finados" },
  { date: "2026-11-15", name: "Proclamação da República" },
  { date: "2026-11-20", name: "Dia Nacional de Zumbi e da Consciência Negra" },
  { date: "2026-12-08", name: "Dia da Justiça" },
  { date: "2026-12-25", name: "Natal" },
];

export function isHoliday(date: Date, holidays: Holiday[] = NATIONAL_HOLIDAYS_2026): boolean {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const str = `${yyyy}-${mm}-${dd}`;
  return holidays.some((h) => h.date === str);
}

export function isRecessoForense(date: Date): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 && day >= 20) return true;
  if (month === 0 && day <= 20) return true;
  return false;
}

export function isBusinessDay(date: Date): boolean {
  const dayOfWeek = date.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) return false;
  if (isHoliday(date)) return false;
  if (isRecessoForense(date)) return false;
  return true;
}

export function getNextBusinessDay(date: Date): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  while (!isBusinessDay(next)) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

export interface DeadlineCalculationResult {
  dataDisponibilizacao: string;
  dataPublicacao: string;
  dataInicioContagem: string;
  prazoDiasUteis: number;
  dataVencimentoFatal: string;
  feriadosIgnorados: string[];
  explicacaoLegal: string[];
}

export function calculateCpcDeadline(
  disponibilizacaoDate: Date,
  diasUteis: number
): DeadlineCalculationResult {
  const pubDate = getNextBusinessDay(disponibilizacaoDate);
  const startDate = getNextBusinessDay(pubDate);

  const formatDate = (d: Date) =>
    d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

  let current = new Date(startDate);
  let daysCounted = 1;
  const skippedItems: string[] = [];

  while (daysCounted < diasUteis) {
    current.setDate(current.getDate() + 1);
    const dayOfWeek = current.getDay();

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      skippedItems.push(
        `${formatDate(current)} (${dayOfWeek === 6 ? "Sábado" : "Domingo"} - Art. 219 CPC)`
      );
      continue;
    }

    if (isHoliday(current)) {
      const h = NATIONAL_HOLIDAYS_2026.find(
        (x) =>
          x.date ===
          `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, "0")}-${String(
            current.getDate()
          ).padStart(2, "0")}`
      );
      if (h) skippedItems.push(`${formatDate(current)} (${h.name})`);
      continue;
    }

    if (isRecessoForense(current)) {
      skippedItems.push(`${formatDate(current)} (Recesso Forense - Art. 220 CPC)`);
      continue;
    }

    daysCounted++;
  }

  return {
    dataDisponibilizacao: formatDate(disponibilizacaoDate),
    dataPublicacao: formatDate(pubDate),
    dataInicioContagem: formatDate(startDate),
    prazoDiasUteis: diasUteis,
    dataVencimentoFatal: formatDate(current),
    feriadosIgnorados: skippedItems,
    explicacaoLegal: [
      `Disponibilização no DJEN: ${formatDate(disponibilizacaoDate)} (Art. 224, § 2º CPC).`,
      `Publicação considerada: ${formatDate(pubDate)} (1º dia útil seguinte).`,
      `Início da Contagem: ${formatDate(startDate)} (Art. 224, § 3º CPC).`,
      `Prazo Fatal (${diasUteis} dias úteis - Art. 219 CPC): ${formatDate(current)} às 23:59.`,
    ],
  };
}
