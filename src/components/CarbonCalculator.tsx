import React, { useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  CloudRain,
  Factory,
  Flame,
  Leaf,
  Send,
   Trees,
  Zap,
} from 'lucide-react';
import { DynamicHeading } from './DynamicHeading';
import { useLanguage } from '../context/LanguageContext';
import { useSite } from '../context/SiteContext';
import { SECTORS_LIST } from '../data/defaults';
import { localizeSector } from '../i18n/translations';

export const CarbonCalculator: React.FC = () => {
  const { lang, t } = useLanguage();
  const { openProposalModal } = useSite();

  const [sector, setSector] = useState<string>(SECTORS_LIST[0].name);
  const [dieselLiters, setDieselLiters] = useState<number>(12000); // Liters/year
  const [electricityKwh, setElectricityKwh] = useState<number>(85000); // kWh/year
  const [gasolineLiters, setGasolineLiters] = useState<number>(4000); // Liters/year
  const [fleetKm, setFleetKm] = useState<number>(25000); // km/year

  const results = useMemo(() => {
    // Emission factors (Angola context: diesel generators, ENDE grid mix, transport)
    const dieselKg = dieselLiters * 2.68; // 2.68 kg CO2 per liter of diesel
    const gasolineKg = gasolineLiters * 2.31; // 2.31 kg CO2 per liter of gasoline
    const electricityKg = electricityKwh * 0.420; // 0.420 kg CO2 per kWh (Angolan grid mix / generator fallback)
    const fleetKg = fleetKm * 0.22; // 0.22 kg CO2 per km for light-medium commercial fleet

    const scope1Kg = dieselKg + gasolineKg;
    const scope2Kg = electricityKg;
    const scope3Kg = fleetKg;

    const totalKg = scope1Kg + scope2Kg + scope3Kg;
    const totalTonnes = totalKg / 1000;

    // Offsetting estimates tailored to Angola's biodiversity and ecosystems
    // 1. Native Miombo / Baobab tree planting (absorbs ~22 kg CO2 per mature tree / year)
    const treesNeeded = Math.round(totalKg / 22);

    // 2. Mangrove / Wetland restoration (Lobito / Kwanza mangroves sequester ~1,200 kg CO2 / hectare / year)
    const mangroveHectares = Math.max(0.5, Number((totalKg / 1200).toFixed(1)));

    // 3. Solar PV offset equivalent (1 kWp produces ~1,500 kWh/year in Angola, offsetting ~630 kg CO2/year)
    const solarKwpNeeded = Math.round(electricityKwh / 2100);

    return {
      scope1Tonnes: Number((scope1Kg / 1000).toFixed(2)),
      scope2Tonnes: Number((scope2Kg / 1000).toFixed(2)),
      scope3Tonnes: Number((scope3Kg / 1000).toFixed(2)),
      totalTonnes: Number(totalTonnes.toFixed(2)),
      treesNeeded,
      mangroveHectares,
      solarKwpNeeded,
    };
  }, [dieselLiters, electricityKwh, gasolineLiters, fleetKm]);

  const handleRequestProposal = () => {
    openProposalModal(
      t('Plano de Descarbonização e Compensação de CO2', 'Decarbonization & CO2 Offset Plan')
    );
  };

  return (
    <section
      id="calculadora-carbono"
      className="py-16 bg-[#F4F7F5] dark:bg-[#0D1E18] border-y border-neutral-200 dark:border-[#224738]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <DynamicHeading
            as="h2"
            kicker={t(
              'Ferramenta Técnica de Sustentabilidade',
              'Technical Sustainability Tool',
              '永續發展與碳排評估工具'
            )}
            title={t(
              'Calculadora de Pegada de Carbono para Empresas e Indústria em Angola',
              'Carbon Footprint Calculator for Businesses & Industry in Angola',
              '安哥拉企業與工業專案碳足跡計算器'
            )}
            alternates={[
              t(
                'Estimativa de Emissões (Escopos 1, 2 e 3) e Plano de Compensação de CO2',
                'Emissions Estimate (Scopes 1, 2 & 3) & CO2 Offset Planning',
                '溫室氣體排放估算（範疇 1、2、3）與碳中和抵換規劃'
              ),
            ]}
            subtitle={t(
              'Estime o impacto carbónico anual das suas operações em Angola e descubra o equivalente em reflorestação de espécies nativas, restauração de mangais e energia solar para atingir a neutralidade.',
              'Estimate the annual carbon impact of your operations in Angola and discover equivalent native reforestation, mangrove restoration, and solar energy offsets.',
              '評估您在安哥拉營運的年度碳排影響，並換算為原生林造林、紅樹林復育與太陽能抵換等具體碳中和方案。'
            )}
            titleClassName="!text-2xl sm:!text-3xl"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#11261E] rounded-2xl border border-neutral-200 dark:border-[#224738] p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-neutral-200 dark:border-[#224738]">
              <div className="w-10 h-10 rounded-xl bg-[#1B6B4A]/10 dark:bg-[#163127] text-[#1B6B4A] dark:text-[#7FD1A8] flex items-center justify-center">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#1B6B4A] dark:text-[#ECF5F0]">
                  {t('Parâmetros Operacionais Anuais', 'Annual Operational Parameters')}
                </h3>
                <p className="text-xs text-[#29332F]/70 dark:text-[#A8CBB9]">
                  {t(
                    'Insira os consumos médios anuais da sua empresa ou projecto industrial',
                    'Enter average annual consumption data for your company or industrial project'
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8] mb-1.5">
                  {t('Sector de Actividade', 'Industry Sector')}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-[#2B5946] bg-white dark:bg-[#0D1E18] text-[#29332F] dark:text-[#ECF5F0] focus:outline-none focus:border-[#1E7E54]"
                >
                  {SECTORS_LIST.map((item) => {
                    const loc = localizeSector(item, lang);
                    return (
                      <option key={item.name} value={item.name}>
                        {loc.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8] mb-1.5">
                    {t('Consumo de Gasóleo / Diesel (Litros/ano)', 'Diesel Consumption (Liters/year)')}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={dieselLiters}
                    onChange={(e) => setDieselLiters(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-neutral-300 dark:border-[#2B5946] bg-white dark:bg-[#0D1E18] text-[#29332F] dark:text-[#ECF5F0] focus:outline-none focus:border-[#1E7E54]"
                  />
                  <p className="text-[11px] text-[#29332F]/60 dark:text-[#A8CBB9] mt-1">
                    {t('Geradores e maquinaria pesada (Escopo 1)', 'Generators & heavy machinery (Scope 1)')}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8] mb-1.5">
                    {t('Electricidade Consumida (kWh/ano)', 'Electricity Consumed (kWh/year)')}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={electricityKwh}
                    onChange={(e) => setElectricityKwh(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-neutral-300 dark:border-[#2B5946] bg-white dark:bg-[#0D1E18] text-[#29332F] dark:text-[#ECF5F0] focus:outline-none focus:border-[#1E7E54]"
                  />
                  <p className="text-[11px] text-[#29332F]/60 dark:text-[#A8CBB9] mt-1">
                    {t('Rede pública ou geradores próprios (Escopo 2)', 'Grid power or facility generators (Scope 2)')}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8] mb-1.5">
                    {t('Consumo de Gasolina (Litros/ano)', 'Gasoline Consumption (Liters/year)')}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={200}
                    value={gasolineLiters}
                    onChange={(e) => setGasolineLiters(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-neutral-300 dark:border-[#2B5946] bg-white dark:bg-[#0D1E18] text-[#29332F] dark:text-[#ECF5F0] focus:outline-none focus:border-[#1E7E54]"
                  />
                  <p className="text-[11px] text-[#29332F]/60 dark:text-[#A8CBB9] mt-1">
                    {t('Frota ligeira e viaturas (Escopo 1)', 'Light vehicles & transport (Scope 1)')}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8] mb-1.5">
                    {t('Quilometragem da Frota (Km/ano)', 'Fleet Logistics Distance (Km/year)')}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={fleetKm}
                    onChange={(e) => setFleetKm(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-neutral-300 dark:border-[#2B5946] bg-white dark:bg-[#0D1E18] text-[#29332F] dark:text-[#ECF5F0] focus:outline-none focus:border-[#1E7E54]"
                  />
                  <p className="text-[11px] text-[#29332F]/60 dark:text-[#A8CBB9] mt-1">
                    {t('Logística de mercadorias e viagens (Escopo 3)', 'Freight logistics & travel (Scope 3)')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Results & Offsetting Equivalents */}
          <div className="lg:col-span-5 bg-white dark:bg-[#11261E] rounded-2xl border border-neutral-200 dark:border-[#224738] p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="pb-4 border-b border-neutral-200 dark:border-[#224738]">
              <p className="text-xs font-semibold text-[#1E7E54] dark:text-[#BCE87D] uppercase tracking-wider">
                {t('Resultados da Estimativa', 'Estimation Results')}
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#1B6B4A] dark:text-[#ECF5F0] tabular-nums">
                  {results.totalTonnes}
                </span>
                <span className="text-sm font-semibold text-[#29332F]/75 dark:text-[#7FD1A8]">
                  {t('toneladas CO₂e / ano', 'tonnes CO₂e / year')}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F4F7F5] dark:bg-[#163127]">
                <span className="font-medium text-[#29332F]/80 dark:text-[#C5DFD1] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <span>{t('Escopo 1 (Combustíveis Directos)', 'Scope 1 (Direct Fuels)')}</span>
                </span>
                <span className="font-mono font-bold tabular-nums text-[#1B6B4A] dark:text-[#BCE87D]">
                  {results.scope1Tonnes} t
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F4F7F5] dark:bg-[#163127]">
                <span className="font-medium text-[#29332F]/80 dark:text-[#C5DFD1] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <span>{t('Escopo 2 (Electricidade)', 'Scope 2 (Electricity)')}</span>
                </span>
                <span className="font-mono font-bold tabular-nums text-[#1B6B4A] dark:text-[#BCE87D]">
                  {results.scope2Tonnes} t
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F4F7F5] dark:bg-[#163127]">
                <span className="font-medium text-[#29332F]/80 dark:text-[#C5DFD1] flex items-center gap-2">
                  <Factory className="w-4 h-4 text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <span>{t('Escopo 3 (Logística e Frota)', 'Scope 3 (Logistics & Fleet)')}</span>
                </span>
                <span className="font-mono font-bold tabular-nums text-[#1B6B4A] dark:text-[#BCE87D]">
                  {results.scope3Tonnes} t
                </span>
              </div>
            </div>

            {/* Offset Equivalents */}
            <div className="pt-4 border-t border-neutral-200 dark:border-[#224738] space-y-3">
              <p className="text-xs font-semibold text-[#1B6B4A] dark:text-[#7FD1A8]">
                {t('Estimativa de Compensação de CO₂ para Neutralidade', 'Estimated CO₂ Offset for Neutrality')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#F4F7F5] dark:bg-[#163127] border border-neutral-200 dark:border-[#224738] text-center space-y-1">
                  <Trees className="w-5 h-5 mx-auto text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <p className="font-mono text-base font-bold text-[#1B6B4A] dark:text-[#ECF5F0] tabular-nums">
                    {results.treesNeeded.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-[#29332F]/70 dark:text-[#A8CBB9]">
                    {t('Árvores Nativas', 'Native Trees')}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F4F7F5] dark:bg-[#163127] border border-neutral-200 dark:border-[#224738] text-center space-y-1">
                  <CloudRain className="w-5 h-5 mx-auto text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <p className="font-mono text-base font-bold text-[#1B6B4A] dark:text-[#ECF5F0] tabular-nums">
                    {results.mangroveHectares} ha
                  </p>
                  <p className="text-[11px] text-[#29332F]/70 dark:text-[#A8CBB9]">
                    {t('Mangais / Zonas Húmidas', 'Mangrove Restoration')}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F4F7F5] dark:bg-[#163127] border border-neutral-200 dark:border-[#224738] text-center space-y-1">
                  <Zap className="w-5 h-5 mx-auto text-[#1B6B4A] dark:text-[#8BC53F]" />
                  <p className="font-mono text-base font-bold text-[#1B6B4A] dark:text-[#ECF5F0] tabular-nums">
                    {results.solarKwpNeeded} kWp
                  </p>
                  <p className="text-[11px] text-[#29332F]/70 dark:text-[#A8CBB9]">
                    {t('Capacidade Solar', 'Solar PV Offset')}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequestProposal}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#1B6B4A] hover:bg-[#1E7E54] dark:bg-[#8BC53F] dark:text-[#182C61] dark:hover:bg-[#9FD354] rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t('Solicitar Proposta de Descarbonização', 'Request Decarbonization Proposal')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
