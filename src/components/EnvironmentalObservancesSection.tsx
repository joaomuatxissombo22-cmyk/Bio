import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe2,
  Leaf,
  MapPin,
  X,
} from 'lucide-react';
import { DynamicHeading } from './DynamicHeading';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../context/LanguageContext';
import { useSite } from '../context/SiteContext';
import {
  computeDaysUntilObservance,
  ENVIRONMENTAL_OBSERVANCES,
  formatObservanceDate,
  getNextRealTimeObservance,
  MONTH_LABELS,
  type EnvironmentalObservance,
} from '../data/environmentalObservances';

type MonthSelection = 'all' | number;

export const EnvironmentalObservancesSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { openProposalModal } = useSite();

  // Real-time clock refreshed every 60s so dates, month highlight, and countdown stay live
  const [now, setNow] = useState<Date>(() => new Date());
  const currentMonth = now.getMonth() + 1;

  // Default to the current real-time month so visitors immediately see this month's observances
  const [selectedMonth, setSelectedMonth] = useState<MonthSelection>(currentMonth);
  const [activeObservance, setActiveObservance] =
    useState<EnvironmentalObservance | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeObservance) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveObservance(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeObservance]);

  const nextMatch = useMemo(() => getNextRealTimeObservance(now), [now]);

  const liveClockLabel = useMemo(() => {
    const locale = lang === 'en' ? 'en-GB' : lang === 'zh' ? 'zh-TW' : 'pt-AO';
    try {
      return new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now);
    } catch {
      return now.toLocaleDateString();
    }
  }, [now, lang]);

  const visibleObservances = useMemo(() => {
    if (selectedMonth === 'all') return ENVIRONMENTAL_OBSERVANCES;
    return ENVIRONMENTAL_OBSERVANCES.filter((item) => item.month === selectedMonth);
  }, [selectedMonth]);

  const monthCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const item of ENVIRONMENTAL_OBSERVANCES) {
      counts[item.month] = (counts[item.month] ?? 0) + 1;
    }
    return counts;
  }, []);

  const getRelativeLabel = (obs: EnvironmentalObservance) => {
    const status = computeDaysUntilObservance(obs, now);
    if (status.isToday) {
      return t('Hoje · Em destaque', 'Today · Live Observance', '今日紀念日');
    }
    if (status.daysUntil === 1) {
      return t('Amanhã', 'Tomorrow', '明天');
    }
    if (status.daysUntil <= 30) {
      return t(
        `Em ${status.daysUntil} dias`,
        `In ${status.daysUntil} days`,
        `${status.daysUntil} 天後`
      );
    }
    if (obs.month === currentMonth && obs.day < now.getDate()) {
      return t('Assinalada este mês', 'Observed this month', '本月已紀念');
    }
    return t(
      `${formatObservanceDate(obs, lang)} ${status.targetYear}`,
      `${formatObservanceDate(obs, lang)}, ${status.targetYear}`,
      `${status.targetYear} 年 ${formatObservanceDate(obs, lang)}`
    );
  };

  return (
    <section
      id="efemerides-ambientais"
      aria-label={t(
        'Notícias das Efemérides Ambientais por Mês em Tempo Real',
        'Real-Time Monthly Environmental Observances & News',
        '各月份即時環境紀念日新聞'
      )}
      className="py-16 bg-white dark:bg-[#081410] border-b border-neutral-200 dark:border-[#224738]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading + Real-Time Date Clock */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <DynamicHeading
              as="h2"
              kicker={t(
                'Calendário Ecológico & Notícias · Tempo Real',
                'Ecological Calendar & News · Real Time',
                '生態行事曆與新聞 · 即時同步'
              )}
              title={t(
                'Notícias das Efemérides Ambientais de Cada Mês',
                'Monthly Environmental Observances & Briefings',
                '每月環境紀念日即時新聞專欄'
              )}
              alternates={[
                t(
                  'Datas Ambientais de Angola e da ONU com Actualização Diária',
                  'Angolan & UN Environmental Dates Tracked in Real Time',
                  '安哥拉與聯合國環保紀念日即時追蹤'
                ),
              ]}
              titleClassName="!text-2xl sm:!text-3xl"
            />
            <p className="text-sm sm:text-base text-[#29332F]/80 dark:text-[#C5DFD1] leading-relaxed">
              {t(
                'Acompanhe em tempo real as datas ambientais nacionais e internacionais de Janeiro a Dezembro, com notícias técnicas e registos fotográficos aplicados à realidade de Angola.',
                'Follow national and international environmental dates from January through December in real time, complete with technical briefings and authentic photography from Angola.',
                '即時追蹤一月至十二月安哥拉與國際重要環境紀念日，搭配在地實景影像與專業技術新聞解讀。'
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B6B4A] dark:text-[#7FD1A8] shrink-0">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums">{liveClockLabel}</span>
          </div>
        </div>

        {/* Real-Time Featured Observance Highlight Banner with Photograph */}
        <div className="group rounded-2xl bg-[#182C61] dark:bg-gradient-to-r dark:from-[#0F241C] dark:to-[#162755] text-white border border-[#182C61] dark:border-[#2B5946] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Photo Panel */}
            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] lg:min-h-full overflow-hidden bg-[#0D1E18]">
              <SafeImage
                src={nextMatch.observance.imageUrl}
                alt={nextMatch.observance.imageAlt[lang]}
                fallbackTitle={nextMatch.observance.title[lang]}
                className="w-full h-full object-cover object-center"
                zoomOnHover
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="w-14 rounded-xl bg-[#182C61]/90 backdrop-blur-xs border border-[#BCE87D]/45 px-2 py-2 text-center shadow-md">
                  <span className="block font-mono text-xl font-bold text-[#BCE87D] leading-none tabular-nums">
                    {String(nextMatch.observance.day).padStart(2, '0')}
                  </span>
                  <span className="block mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/90">
                    {MONTH_LABELS[lang].short[nextMatch.observance.month - 1]}
                  </span>
                </div>
                <span className="text-xs font-semibold text-white drop-shadow-xs">
                  {nextMatch.observance.theme[lang]}
                </span>
              </div>
            </div>

            {/* Content Panel */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#BCE87D] font-semibold">
                  <span>
                    {nextMatch.isToday
                      ? t('Efeméride Ambiental de Hoje', 'Today’s Environmental Observance', '今日環境紀念日')
                      : t('Próxima Efeméride Ambiental', 'Next Environmental Observance', '即將到來的環境紀念日')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-white/90">
                    {nextMatch.isToday
                      ? t('A decorrer hoje', 'Happening today', '今日進行中')
                      : nextMatch.daysUntil === 1
                        ? t('Falta 1 dia', '1 day remaining', '倒數 1 天')
                        : t(
                            `Faltam ${nextMatch.daysUntil} dias`,
                            `${nextMatch.daysUntil} days remaining`,
                            `倒數 ${nextMatch.daysUntil} 天`
                          )}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-white/80 tabular-nums">
                    {formatObservanceDate(nextMatch.observance, lang)}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {nextMatch.observance.title[lang]} — {nextMatch.observance.newsHeadline[lang]}
                </h3>

                <p className="text-sm text-white/85 leading-relaxed">
                  {nextMatch.observance.summary[lang]}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveObservance(nextMatch.observance)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#8BC53F] text-[#182C61] hover:bg-[#9FD354] transition-colors whitespace-nowrap"
                >
                  <span>{t('Ler Notícia da Efeméride', 'Read Observance Briefing', '閱讀紀念日專文')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 12-Month Interactive Filter Selector */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#29332F]/70 dark:text-[#A8CBB9]">
            <span>
              {selectedMonth === 'all'
                ? t(
                    `A mostrar todas as ${ENVIRONMENTAL_OBSERVANCES.length} efemérides do ano (Janeiro a Dezembro)`,
                    `Showing all ${ENVIRONMENTAL_OBSERVANCES.length} annual observances (January to December)`,
                    `顯示全年 ${ENVIRONMENTAL_OBSERVANCES.length} 項環境紀念日（1 月至 12 月）`
                  )
                : t(
                    `Mês seleccionado: ${MONTH_LABELS[lang].full[selectedMonth - 1]} (${visibleObservances.length} efemérides)`,
                    `Selected month: ${MONTH_LABELS[lang].full[selectedMonth - 1]} (${visibleObservances.length} observances)`,
                    `已選擇月份：${MONTH_LABELS[lang].full[selectedMonth - 1]}（共 ${visibleObservances.length} 項）`
                  )}
            </span>

            {selectedMonth !== currentMonth && (
              <button
                type="button"
                onClick={() => setSelectedMonth(currentMonth)}
                className="font-semibold text-[#1B6B4A] dark:text-[#8BC53F] hover:underline whitespace-nowrap"
              >
                {t(
                  `Voltar ao mês actual (${MONTH_LABELS[lang].full[currentMonth - 1]})`,
                  `Back to current month (${MONTH_LABELS[lang].full[currentMonth - 1]})`,
                  `返回本月（${MONTH_LABELS[lang].full[currentMonth - 1]}）`
                )}
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t('Seleccionar mês das efemérides ambientais', 'Select month for environmental observances', '依月份篩選環境紀念日')}
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedMonth === 'all'}
              onClick={() => setSelectedMonth('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                selectedMonth === 'all'
                  ? 'bg-[#1B6B4A] text-white border-[#1B6B4A] dark:bg-[#8BC53F] dark:text-[#182C61] dark:border-[#8BC53F]'
                  : 'bg-[#F4F7F5] dark:bg-[#11261E] text-[#29332F] dark:text-[#DCECE3] border-neutral-200 dark:border-[#224738] hover:border-[#1B6B4A]/50'
              }`}
            >
              {t(`Ano Todo (${ENVIRONMENTAL_OBSERVANCES.length})`, `Full Year (${ENVIRONMENTAL_OBSERVANCES.length})`, `全年 (${ENVIRONMENTAL_OBSERVANCES.length})`)}
            </button>

            {MONTH_LABELS[lang].short.map((label, idx) => {
              const monthNum = idx + 1;
              const isSelected = selectedMonth === monthNum;
              const isCurrent = monthNum === currentMonth;

              return (
                <button
                  key={monthNum}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedMonth(monthNum)}
                  title={`${MONTH_LABELS[lang].full[idx]} (${monthCounts[monthNum] ?? 0})`}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isSelected
                      ? 'bg-[#1B6B4A] text-white border-[#1B6B4A] dark:bg-[#8BC53F] dark:text-[#182C61] dark:border-[#8BC53F]'
                      : isCurrent
                        ? 'bg-[#182C61]/10 dark:bg-[#163127] text-[#182C61] dark:text-[#BCE87D] border-[#182C61]/40 dark:border-[#8BC53F]/50 hover:border-[#1B6B4A]'
                        : 'bg-white dark:bg-[#11261E] text-[#29332F]/85 dark:text-[#C5DFD1] border-neutral-200 dark:border-[#224738] hover:border-[#1B6B4A]/50'
                  }`}
                >
                  {label}
                  {isCurrent ? ' ·' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Observance News Cards Grid with Dedicated Photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleObservances.map((obs) => {
            const status = computeDaysUntilObservance(obs, now);
            const isNext = nextMatch.observance.id === obs.id;

            return (
              <article
                key={obs.id}
                className={`group rounded-xl border overflow-hidden flex flex-col transition-colors ${
                  status.isToday || isNext
                    ? 'bg-[#F4F7F5] dark:bg-[#11261E] border-[#1B6B4A]/55 dark:border-[#8BC53F]/65'
                    : 'bg-white dark:bg-[#11261E] border-neutral-200 dark:border-[#224738] hover:border-[#7FD1A8] dark:hover:border-[#8BC53F]/50'
                }`}
              >
                {/* Card Photograph Header with Date Stamp */}
                <div className="relative h-48 overflow-hidden bg-[#1B6B4A]/10 dark:bg-[#163127]">
                  <SafeImage
                    src={obs.imageUrl}
                    alt={obs.imageAlt[lang]}
                    fallbackTitle={obs.title[lang]}
                    className="w-full h-full object-cover object-[50%_25%]"
                    zoomOnHover
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 w-12 h-12 rounded-lg bg-[#1B6B4A]/95 dark:bg-[#0D1E18]/95 text-white dark:text-[#BCE87D] border border-white/25 dark:border-[#8BC53F]/50 flex flex-col items-center justify-center shadow-md backdrop-blur-xs">
                    <span className="font-mono text-base font-bold leading-none tabular-nums">
                      {String(obs.day).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider mt-0.5 opacity-95">
                      {MONTH_LABELS[lang].short[obs.month - 1]}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white">
                    <span className="inline-flex items-center gap-1.5 truncate drop-shadow-xs">
                      {obs.scope === 'angola' ? (
                        <MapPin className="w-3.5 h-3.5 text-[#BCE87D] shrink-0" aria-hidden="true" />
                      ) : (
                        <Globe2 className="w-3.5 h-3.5 text-[#BCE87D] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{obs.theme[lang]}</span>
                    </span>
                    <span className="font-mono text-[#BCE87D] tabular-nums shrink-0 drop-shadow-xs">
                      {getRelativeLabel(obs)}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex-1 space-y-2">
                    <p className="text-xs font-semibold text-[#182C61] dark:text-[#7FD1A8]">
                      {obs.title[lang]}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#1B6B4A] dark:text-[#ECF5F0] leading-snug">
                      {obs.newsHeadline[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#29332F]/80 dark:text-[#C5DFD1] leading-relaxed">
                      {obs.summary[lang]}
                    </p>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-5 pt-4 border-t border-neutral-200/70 dark:border-[#224738] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#29332F]/65 dark:text-[#9FC3B2] tabular-nums">
                      {formatObservanceDate(obs, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveObservance(obs)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B6B4A] dark:text-[#BCE87D] hover:text-[#1E7E54] dark:hover:text-[#7FD1A8] transition-colors whitespace-nowrap"
                    >
                      <span>{t('Ler Notícia', 'Read Briefing', '閱讀全文')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Observance News Reader Modal with Full Header Photograph */}
      {activeObservance && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeObservance.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveObservance(null);
          }}
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#11261E] border border-neutral-200 dark:border-[#2B5946] shadow-2xl overflow-hidden my-8">
            <div className="relative h-56 sm:h-64 bg-[#182C61] dark:bg-[#0D1E18]">
              <SafeImage
                src={activeObservance.imageUrl}
                alt={activeObservance.imageAlt[lang]}
                fallbackTitle={activeObservance.title[lang]}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={() => setActiveObservance(null)}
                aria-label={t('Fechar notícia da efeméride', 'Close observance briefing', '關閉紀念日視窗')}
                className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/95 dark:bg-[#0D1E18]/90 text-[#1B6B4A] dark:text-[#ECF5F0] hover:bg-white dark:hover:bg-[#163127] flex items-center justify-center shadow-sm transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#BCE87D] font-medium">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">
                    {formatObservanceDate(activeObservance, lang)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeObservance.theme[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {getRelativeLabel(activeObservance)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-white/90">
                  {activeObservance.title[lang]}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5 max-h-[65vh] overflow-y-auto">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1B6B4A] dark:text-[#ECF5F0] leading-snug">
                {activeObservance.newsHeadline[lang]}
              </h3>

              <div className="space-y-4">
                {activeObservance.body[lang].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#29332F]/90 dark:text-[#DCECE3] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-[#F4F7F5] dark:bg-[#0D1E18] border border-neutral-200 dark:border-[#224738] space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-bold text-[#1B6B4A] dark:text-[#8BC53F]">
                  <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t('Actuação Técnica da BIOSFERA', 'BIOSFERA Technical Support', 'BIOSFERA 專業技術支援')}
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-[#29332F]/85 dark:text-[#C5DFD1] leading-relaxed">
                  {activeObservance.biosferaAction[lang]}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const topic = activeObservance.title[lang];
                    setActiveObservance(null);
                    openProposalModal(topic);
                  }}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#1B6B4A] text-white hover:bg-[#1E7E54] dark:bg-[#8BC53F] dark:text-[#182C61] dark:hover:bg-[#9FD354] transition-colors"
                >
                  {t('Solicitar Apoio Técnico', 'Request Technical Advisory', '申請專業技術顧問')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveObservance(null)}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#F4F7F5] dark:bg-[#163127] text-[#29332F] dark:text-[#ECF5F0] border border-neutral-200 dark:border-[#2B5946] hover:border-[#1B6B4A] transition-colors"
                >
                  {t('Fechar', 'Close', '關閉')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
