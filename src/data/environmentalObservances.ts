import type { SiteLanguage } from '../context/LanguageContext';

export interface EnvironmentalObservance {
  id: string;
  month: number; // 1..12
  day: number; // 1..31
  scope: 'angola' | 'internacional';
  imageUrl: string;
  imageAlt: Record<SiteLanguage, string>;
  theme: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  newsHeadline: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  body: Record<SiteLanguage, string[]>;
  biosferaAction: Record<SiteLanguage, string>;
}

export const MONTH_LABELS: Record<
  SiteLanguage,
  { short: string[]; full: string[] }
> = {
  pt: {
    short: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    full: [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ],
  },
  en: {
    short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    full: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  zh: {
    short: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    full: [
      '一月',
      '二月',
      '三月',
      '四月',
      '五月',
      '六月',
      '七月',
      '八月',
      '九月',
      '十月',
      '十一月',
      '十二月',
    ],
  },
};

export const ENVIRONMENTAL_OBSERVANCES: EnvironmentalObservance[] = [
  // JANEIRO (1)
  {
    id: 'efem-01-26-educacao-ambiental',
    month: 1,
    day: 26,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL9893_762c4169.jpg',
    imageAlt: {
      pt: 'Equipa da BIOSFERA em sessão técnica de educação ambiental e briefing de segurança',
      en: 'BIOSFERA technical team in an environmental education and safety briefing session',
      zh: 'BIOSFERA 技術團隊進行環境教育與現場安全簡報',
    },
    theme: {
      pt: 'Educação & Sensibilização',
      en: 'Education & Awareness',
      zh: '環境教育與宣導',
    },
    title: {
      pt: 'Dia Mundial da Educação Ambiental',
      en: 'World Environmental Education Day',
      zh: '世界環境教育日',
    },
    newsHeadline: {
      pt: 'Capacitação técnica e literacia ambiental como base da conformidade empresarial em Angola',
      en: 'Technical training and environmental literacy as pillars of corporate compliance in Angola',
      zh: '以專業培訓與環境素養奠定安哥拉企業法規遵循基礎',
    },
    summary: {
      pt: 'Assinalado anualmente a 26 de Janeiro, reforça o papel da formação contínua na prevenção de incidentes ambientais e na adopção de boas práticas em contexto industrial e comunitário.',
      en: 'Marked annually on January 26, highlighting continuous training in preventing environmental incidents and embedding sound practices across industry and communities.',
      zh: '每年 1 月 26 日紀念，強調持續培訓在預防環境事故及推動工業與社區永續實務上的關鍵價值。',
    },
    body: {
      pt: [
        'Instituído na sequência da Declaração de Belgrado, o Dia Mundial da Educação Ambiental recorda que a protecção dos ecossistemas começa pela capacitação informada de gestores, técnicos e comunidades locais.',
        'Nas empresas que operam em Angola, programas estruturados de sensibilização interna reduzem falhas operacionais na segregação de resíduos, no manuseamento de substâncias perigosas e no cumprimento das condicionantes das licenças ambientais.',
      ],
      en: [
        'Established following the Belgrade Charter, World Environmental Education Day emphasizes that ecosystem protection starts with well-informed managers, engineers, and local communities.',
        'Across Angolan operations, structured staff awareness programs directly reduce operational errors in waste segregation, hazardous material handling, and environmental permit compliance.',
      ],
      zh: [
        '世界環境教育日提醒各界，生態保育始於企業管理者、工程師與在地社區的環境知能建構。',
        '在安哥拉營運的企業導入系統化內部培訓，能有效降低廢棄物分類失誤、有害物質操作風險並落實環境許可附帶條件。',
      ],
    },
    biosferaAction: {
      pt: 'A BIOSFERA dinamiza acções de formação ambiental e sessões técnicas de implementação de PGA e PGR para equipas operacionais.',
      en: 'BIOSFERA delivers tailored environmental training and practical EMP/PGR onboarding sessions for operational teams.',
      zh: 'BIOSFERA 為企業營運團隊提供客製化環境教育與 PGA／PGR 實務執行培訓。',
    },
  },
  {
    id: 'efem-01-31-dia-nacional-ambiente-angola',
    month: 1,
    day: 31,
    scope: 'angola',
    imageUrl: '/assets/aistudio/_MGL0372_copy_b3ed7f8b.jpg',
    imageAlt: {
      pt: 'Brigada multidisciplinar da BIOSFERA em campanha nacional ambiental em Angola',
      en: 'BIOSFERA multidisciplinary brigade during a nationwide environmental campaign in Angola',
      zh: 'BIOSFERA 跨專業技術團隊於安哥拉全國環境監測現場',
    },
    theme: {
      pt: 'Efeméride Nacional · Angola',
      en: 'National Observance · Angola',
      zh: '安哥拉國家環境日',
    },
    title: {
      pt: 'Dia Nacional do Ambiente de Angola',
      en: 'Angola National Environment Day',
      zh: '安哥拉國家環境日',
    },
    newsHeadline: {
      pt: '31 de Janeiro celebra o compromisso nacional com a protecção ambiental e o desenvolvimento sustentável',
      en: 'January 31 celebrates Angola’s national commitment to environmental protection and sustainable growth',
      zh: '1 月 31 日凝聚安哥拉全國環境保護與永續發展共識',
    },
    summary: {
      pt: 'Data maior do calendário ambiental angolano, promovendo o balanço das políticas de conservação, licenciamento rigoroso e valorização dos recursos naturais nas 18 províncias.',
      en: 'Flagship date on Angola’s environmental calendar, reviewing conservation milestones, rigorous permitting, and sustainable stewardship of natural resources nationwide.',
      zh: '安哥拉年度最重要的環保紀念日，檢視全國生態保育政策、嚴謹環評許可制度與自然資源永續治理成果。',
    },
    body: {
      pt: [
        'Celebrado todos os anos a 31 de Janeiro em todo o território nacional, o Dia Nacional do Ambiente mobiliza instituições públicas, sector privado e sociedade civil em torno da gestão responsável dos recursos naturais de Angola.',
        'A data reforça a importância do cumprimento da Lei de Bases do Ambiente e do Decreto Presidencial n.º 117/20, assegurando que investimentos industriais, energéticos e de infra-estruturas cresçam em equilíbrio com o meio envolvente.',
      ],
      en: [
        'Observed nationwide every January 31, Angola National Environment Day unites public authorities, private operators, and civil society around responsible stewardship of Angola’s natural wealth.',
        'The occasion underscores compliance with the Environmental Framework Law and Presidential Decree No. 117/20 so industrial, energy, and infrastructure investments advance in harmony with ecosystems.',
      ],
      zh: [
        '每年 1 月 31 日全國共同紀念的安哥拉國家環境日，串聯政府機構、企業與公民社會，共同推動自然資源負責任治理。',
        '該節日重申遵循安哥拉環境基本法與第 117/20 號總統令的重要性，確保工業、能源與基礎建設投資與自然生態和諧共榮。',
      ],
    },
    biosferaAction: {
      pt: 'Há mais de 10 anos, a BIOSFERA apoia empresas em todo o país com EIA, auditorias e planos de gestão alinhados com a legislação angolana.',
      en: 'For over a decade, BIOSFERA has supported organizations nationwide with EIAs, audits, and management plans aligned with Angolan law.',
      zh: 'BIOSFERA 深耕安哥拉逾十年，持續透過環評、稽核與環境管理計畫協助全國企業落實法規遵循。',
    },
  },

  // FEVEREIRO (2)
  {
    id: 'efem-02-02-zonas-humidas',
    month: 2,
    day: 2,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0290_3eb05d95.jpg',
    imageAlt: {
      pt: 'Reconhecimento técnico da BIOSFERA em zona húmida e margem fluvial de Angola',
      en: 'BIOSFERA technical reconnaissance in an Angolan wetland and riparian corridor',
      zh: 'BIOSFERA 團隊於安哥拉濕地與河岸生態區進行現場勘查',
    },
    theme: {
      pt: 'Ecossistemas Aquáticos',
      en: 'Aquatic Ecosystems',
      zh: '濕地生態保育',
    },
    title: {
      pt: 'Dia Mundial das Zonas Húmidas',
      en: 'World Wetlands Day',
      zh: '世界濕地日',
    },
    newsHeadline: {
      pt: 'Protecção de lagoas, estuários e bacias hidrográficas na resiliência hídrica de Angola',
      en: 'Safeguarding lagoons, estuaries, and river basins for Angola’s water resilience',
      zh: '守護湖泊、河口與流域濕地，強化安哥拉水資源韌性',
    },
    summary: {
      pt: 'Comemorado a 2 de Fevereiro em memória da Convenção de Ramsar, destaca o papel das zonas húmidas na filtragem natural da água, controlo de cheias e abrigo da biodiversidade.',
      en: 'Marked on February 2 in honor of the Ramsar Convention, spotlighting wetlands’ vital role in water filtration, flood regulation, and biodiversity habitats.',
      zh: '2 月 2 日紀念拉姆薩濕地公約，彰顯濕地在水質淨化、防洪調蓄與生物多樣性棲地上的不可替代功能。',
    },
    body: {
      pt: [
        'As zonas húmidas — incluindo estuários costeiros, lagoas interiores e planícies aluviais — actuam como esponjas naturais que regulam cheias sazonais e mantêm a qualidade das águas superficiais.',
        'Projectos localizados nas proximidades de corredores fluviais e costeiros requerem caracterização hidrológica rigorosa e monitorização contínua de parâmetros físico-químicos da água.',
      ],
      en: [
        'Wetlands — including coastal estuaries, inland lagoons, and floodplains — act as natural buffers that regulate seasonal flooding and preserve surface water quality.',
        'Developments near riverine and coastal corridors require rigorous hydrological baselines and continuous physico-chemical water quality monitoring.',
      ],
      zh: [
        '海岸河口、內陸湖泊與沖積平原等濕地是天然蓄水緩衝區，能調節季節性洪水並維持地表水品質。',
        '鄰近河川與海岸廊道的開發專案須執行嚴謹的水文基線調查及長期水質理化監測。',
      ],
    },
    biosferaAction: {
      pt: 'Executamos levantamentos de linha de base hídrica, campanhas de amostragem de água e monitorização ecológica de zonas sensíveis.',
      en: 'We perform water baseline surveys, field sampling campaigns, and ecological monitoring in sensitive aquatic zones.',
      zh: '我們提供水域基線調查、現場水質採樣與生態敏感區長期監測服務。',
    },
  },
  {
    id: 'efem-02-14-energia',
    month: 2,
    day: 14,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_15.45.33__1__104be78e.jpeg',
    imageAlt: {
      pt: 'Auditoria técnica e eficiência energética em instalação industrial acompanhada pela BIOSFERA',
      en: 'Technical audit and energy efficiency assessment inside an industrial facility by BIOSFERA',
      zh: 'BIOSFERA 專家於工業廠區進行能效與環境稽核作業',
    },
    theme: {
      pt: 'Eficiência Energética',
      en: 'Energy Efficiency',
      zh: '能源效率與轉型',
    },
    title: {
      pt: 'Dia Mundial da Energia',
      en: 'World Energy Day',
      zh: '世界能源日',
    },
    newsHeadline: {
      pt: 'Eficiência energética e transição limpa ganham prioridade em auditorias industriais',
      en: 'Energy efficiency and clean transition gain priority in industrial audits',
      zh: '節能增效與潔淨能源轉型成為工業環境稽核核心焦點',
    },
    summary: {
      pt: 'Celebrado a 14 de Fevereiro, incentiva a racionalização do consumo energético, a redução de emissões de geradores e a integração gradual de fontes renováveis.',
      en: 'Observed on February 14, promoting smarter energy use, lower generator emissions, and gradual integration of renewable power sources.',
      zh: '2 月 14 日倡議企業優化能源消耗、降低發電機排放，並逐步導入再生能源系統。',
    },
    body: {
      pt: [
        'O uso eficiente da energia representa uma das medidas mais directas para reduzir custos operacionais e emissões atmosféricas em unidades fabris, logísticas e comerciais.',
        'Monitorizar consumos, optimizar sistemas de climatização e avaliar soluções solares híbridas são passos concretos integrados nos planos modernos de gestão ambiental.',
      ],
      en: [
        'Energy efficiency is one of the fastest levers to lower both operating costs and atmospheric emissions across industrial, logistics, and commercial sites.',
        'Tracking energy intensity, optimizing HVAC systems, and integrating hybrid solar solutions are core pillars of modern environmental management plans.',
      ],
      zh: [
        '提升能源使用效率是製造業、物流中心與商業設施同步降低營運成本與大氣排放最直接的策略。',
        '追蹤能耗數據、優化空調製程並評估太陽能混合系統，已成為現代環境管理計畫的核心項目。',
      ],
    },
    biosferaAction: {
      pt: 'Integramos indicadores de eficiência energética e controlo de emissões nas auditorias ambientais e nos Planos de Gestão Ambiental.',
      en: 'We embed energy-efficiency benchmarks and emissions controls into our environmental audits and EMPs.',
      zh: '我們於環境稽核與環境管理計畫中整合能效基準與排放管控指標。',
    },
  },

  // MARÇO (3)
  {
    id: 'efem-03-03-vida-selvagem',
    month: 3,
    day: 3,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0392_6158335f.jpg',
    imageAlt: {
      pt: 'Fauna silvestre nativa documentada em levantamento ecológico da BIOSFERA em Angola',
      en: 'Native wild fauna documented during a BIOSFERA ecological survey in Angola',
      zh: 'BIOSFERA 生態調查期間記錄之安哥拉本土野生動物',
    },
    theme: {
      pt: 'Biodiversidade & Fauna',
      en: 'Biodiversity & Wildlife',
      zh: '野生動植物保育',
    },
    title: {
      pt: 'Dia Mundial da Vida Selvagem',
      en: 'World Wildlife Day',
      zh: '世界野生動植物日',
    },
    newsHeadline: {
      pt: 'Inventários de fauna e flora reforçam a conservação da biodiversidade em corredores de projectos',
      en: 'Fauna and flora inventories strengthen biodiversity protection across project corridors',
      zh: '動植物生態盤點強化開發廊道之生物多樣性防護',
    },
    summary: {
      pt: 'Proclamado pela ONU a 3 de Março, valoriza a fauna e flora silvestres e alerta para a protecção de habitats naturais face à expansão de infra-estruturas.',
      en: 'Proclaimed by the UN for March 3, celebrating wild fauna and flora and highlighting habitat protection alongside infrastructure expansion.',
      zh: '聯合國訂定 3 月 3 日為世界野生動植物日，強調在基礎設施擴展過程中守護自然棲地與本土物種。',
    },
    body: {
      pt: [
        'Angola alberga uma extraordinária diversidade de biomas — da floresta húmida do Maiombe às savanas centrais e ao deserto do Namibe — exigindo cuidados técnicos redobrados no planeamento territorial.',
        'Inventários ecológicos prévios permitem identificar espécies sensíveis, definir corredores de protecção e aplicar medidas eficazes de mitigação antes do início das obras.',
      ],
      en: [
        'Angola encompasses remarkable biomes — from the Maiombe rainforest to central savannas and the Namib desert — demanding thorough ecological planning.',
        'Pre-project biodiversity inventories identify sensitive species, define conservation buffers, and embed mitigation controls before ground works begin.',
      ],
      zh: [
        '安哥拉擁有從馬永貝雨林、中部草原至納米比沙漠的多元生態系，國土與專案規劃須格外謹慎。',
        '動工前執行生態基線調查可精準辨識敏感物種、劃設緩衝廊道並落實減緩保護措施。',
      ],
    },
    biosferaAction: {
      pt: 'Realizamos levantamentos de biodiversidade terrestre e aquática como parte integrante dos Estudos de Impacte Ambiental (EIA).',
      en: 'We conduct terrestrial and aquatic biodiversity surveys as an integral component of Environmental Impact Assessments (EIAs).',
      zh: '我們於環境影響評估 (EIA) 中執行完整的陸域與水域生物多樣性調查。',
    },
  },
  {
    id: 'efem-03-21-florestas',
    month: 3,
    day: 21,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL9957_f60af188.jpg',
    imageAlt: {
      pt: 'Transecto ecológico e caracterização de cobertura florestal e savana em Angola',
      en: 'Ecological transect and woodland-savanna vegetation survey in Angola',
      zh: '安哥拉森林與草原植被生態樣線調查實景',
    },
    theme: {
      pt: 'Florestas & Cobertura Vegetal',
      en: 'Forests & Vegetation Cover',
      zh: '森林與植被復育',
    },
    title: {
      pt: 'Dia Internacional das Florestas',
      en: 'International Day of Forests',
      zh: '國際森林日',
    },
    newsHeadline: {
      pt: 'Gestão sustentável da cobertura vegetal e planos de reflorestação compensatória em empreendimentos',
      en: 'Sustainable vegetation management and compensatory reforestation plans in development projects',
      zh: '推動開發專案永續植被管理與生態補償造林計畫',
    },
    summary: {
      pt: 'Celebrado a 21 de Março pela ONU, sublinha a importância das florestas na captura de carbono, estabilidade dos solos e equilíbrio climático regional.',
      en: 'Observed on March 21 by the UN, underscoring forests’ role in carbon sequestration, soil stability, and regional climate regulation.',
      zh: '聯合國 3 月 21 日國際森林日強調森林在碳匯吸收、水土保持與區域氣候調節的關鍵作用。',
    },
    body: {
      pt: [
        'A conservação da cobertura florestal e a recuperação de áreas intervencionadas são determinantes para travar a erosão dos solos e preservar nascentes.',
        'Nos projectos de terraplanagem, mineração e infra-estruturas, a desmatação deve ser estritamente controlada e acompanhada por planos de recuperação paisagística com espécies nativas.',
      ],
      en: [
        'Preserving woodland cover and restoring disturbed ground are critical to halting soil erosion and protecting headwaters.',
        'Across earthworks, mining, and infrastructure sites, land clearing must be tightly controlled and paired with native-species restoration programs.',
      ],
      zh: [
        '維護森林覆蓋並復育擾動土地，是遏止土壤侵蝕與保護水源頭的關鍵措施。',
        '在整地、採礦與基礎建設工程中，須嚴格控管伐林範圍並搭配原生植物生態復育方案。',
      ],
    },
    biosferaAction: {
      pt: 'Elaboramos Planos de Recuperação de Áreas Degradadas (PRAD) e fiscalização ambiental de frentes de obra.',
      en: 'We prepare Degraded Land Rehabilitation Plans and deliver on-site environmental supervision for civil works.',
      zh: '我們提供退化土地生態復育計畫編製及施工現場環境監理服務。',
    },
  },
  {
    id: 'efem-03-22-agua',
    month: 3,
    day: 22,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0362_311a9a2d.jpg',
    imageAlt: {
      pt: 'Monitorização in situ da qualidade da água com sonda multiparâmetro junto à margem fluvial',
      en: 'In situ water quality monitoring with a multiparameter probe along a river shoreline',
      zh: '於河岸現場使用多參數探測儀進行水質實測監測',
    },
    theme: {
      pt: 'Recursos Hídricos',
      en: 'Water Resources',
      zh: '水資源管理',
    },
    title: {
      pt: 'Dia Mundial da Água',
      en: 'World Water Day',
      zh: '世界水日',
    },
    newsHeadline: {
      pt: 'Monitorização de qualidade da água e tratamento de efluentes em foco no 22 de Março',
      en: 'Water quality monitoring and effluent treatment take center stage on March 22',
      zh: '3 月 22 日聚焦水質實測監測與工業廢水合規處理',
    },
    summary: {
      pt: 'Efeméride global da ONU dedicada à protecção dos recursos hídricos doces, eficiência no consumo industrial e controlo rigoroso de descargas de efluentes.',
      en: 'Global UN observance dedicated to protecting freshwater resources, industrial water efficiency, and strict effluent discharge controls.',
      zh: '聯合國全球性節日，聚焦淡水資源保護、工業用水效率與放流水質嚴格把關。',
    },
    body: {
      pt: [
        'O controlo periódico de parâmetros como pH, turbidez, oxigénio dissolvido, condutividade e carga orgânica permite detectar desvios precocemente e proteger rios e aquíferos.',
        'A implementação de circuitos fechados de reutilização e estações de tratamento de águas residuais (ETAR) reduz significativamente a pegada hídrica das operações.',
      ],
      en: [
        'Periodic monitoring of pH, turbidity, dissolved oxygen, conductivity, and organic load catches anomalies early to safeguard rivers and aquifers.',
        'Closed-loop water reuse and properly operated wastewater treatment systems substantially reduce operational water footprints.',
      ],
      zh: [
        '定期監測 pH 值、濁度、溶氧、導電度與有機負荷等參數，能及早預警異常並保護河川與地下水層。',
        '導入循環水再利用系統與妥善運作廢水處理設施，可大幅降低企業營運水足跡。',
      ],
    },
    biosferaAction: {
      pt: 'Realizamos campanhas de colheita e medição in situ de águas superficiais, subterrâneas e efluentes com cadeia de custódia auditável.',
      en: 'We perform in situ measurements and accredited chain-of-custody sampling of surface water, groundwater, and effluents.',
      zh: '我們執行地表水、地下水與放流水的現場快測及具完整監管鏈的實驗室採樣分析。',
    },
  },

  // ABRIL (4)
  {
    id: 'efem-04-22-mae-terra',
    month: 4,
    day: 22,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0157_cc28238c.jpg',
    imageAlt: {
      pt: 'Brigada ambiental da BIOSFERA em protecção de ecossistemas naturais em Angola',
      en: 'BIOSFERA environmental field brigade protecting natural ecosystems in Angola',
      zh: 'BIOSFERA 現場技術團隊守護安哥拉自然生態系統',
    },
    theme: {
      pt: 'Planeta & Sustentabilidade',
      en: 'Planet & Sustainability',
      zh: '地球永續守護',
    },
    title: {
      pt: 'Dia Internacional da Mãe Terra',
      en: 'International Mother Earth Day',
      zh: '國際地球日',
    },
    newsHeadline: {
      pt: 'Responsabilidade ecológica corporativa e critérios ESG fortalecem projectos sustentáveis',
      en: 'Corporate ecological stewardship and ESG metrics strengthen sustainable projects',
      zh: '企業生態責任與 ESG 實績成為專案永續競爭力關鍵',
    },
    summary: {
      pt: 'Assinalado a 22 de Abril em todo o mundo, promove a harmonia com a natureza, a economia circular e metas mensuráveis de redução de impactes ambientais.',
      en: 'Celebrated worldwide on April 22, advancing harmony with nature, circular economy models, and measurable impact-reduction targets.',
      zh: '4 月 22 日全球響應，倡導與自然和諧共生、循環經濟模式與可量化的減碳減廢目標。',
    },
    body: {
      pt: [
        'O Dia da Terra convida empresas e cidadãos a traduzir intenções ambientais em indicadores mensuráveis de prevenção da poluição, uso racional de recursos e transparência.',
        'Integrar critérios ambientais desde a concepção de cada projecto reduz passivos futuros e aumenta a aceitação junto das comunidades e financiadores.',
      ],
      en: [
        'Earth Day calls on businesses and citizens alike to translate environmental pledges into measurable pollution-prevention and resource-efficiency metrics.',
        'Embedding environmental criteria at project design stage avoids future liabilities and strengthens community and investor trust.',
      ],
      zh: [
        '地球日呼籲企業與社會將環保承諾化為具體的污染防治、資源節約與資訊透明績效。',
        '於專案規劃初期即納入環境準則，可避免後續法規風險並贏得社區與投資人信任。',
      ],
    },
    biosferaAction: {
      pt: 'Apoiamos organizações na estruturação de programas de sustentabilidade, relatórios de desempenho e conformidade ESG.',
      en: 'We help organizations structure sustainability programs, quarterly performance tracking, and ESG compliance.',
      zh: '我們協助企業建構永續管理方案、季度環境績效追蹤與 ESG 合規體系。',
    },
  },
  {
    id: 'efem-04-28-seguranca-trabalho',
    month: 4,
    day: 28,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/17_ff3868a9.jpg',
    imageAlt: {
      pt: 'Especialistas da BIOSFERA em controlo ocupacional de ruído e higiene e segurança (PHST)',
      en: 'BIOSFERA specialists conducting occupational noise and health-safety (OHSP) checks',
      zh: 'BIOSFERA 專家執行工業噪音與職業安全衛生 (PHST) 檢測',
    },
    theme: {
      pt: 'Saúde, Higiene & Segurança (PHST)',
      en: 'Occupational Health & Safety (OHSP)',
      zh: '職業安全衛生 (PHST)',
    },
    title: {
      pt: 'Dia Mundial da Segurança e Saúde no Trabalho',
      en: 'World Day for Safety and Health at Work',
      zh: '世界職業安全衛生日',
    },
    newsHeadline: {
      pt: 'Prevenção de riscos ocupacionais, ruído industrial e qualidade do ar em ambientes laborais',
      en: 'Preventing workplace hazards, industrial noise, and indoor air risks across operations',
      zh: '強化職場危害預防、工業噪音管控與作業環境空氣品質',
    },
    summary: {
      pt: 'Promovido pela OIT a 28 de Abril, destaca a ligação directa entre ambientes de trabalho seguros, controlo de exposições ambientais e protecção dos trabalhadores.',
      en: 'Led by the ILO on April 28, underscoring the direct link between safe workplaces, environmental exposure control, and worker wellbeing.',
      zh: '國際勞工組織訂定 4 月 28 日，強調安全職場、環境暴露控制與員工健康的緊密關聯。',
    },
    body: {
      pt: [
        'A gestão ambiental moderna caminha lado a lado com a Higiene, Saúde e Segurança no Trabalho (HST), assegurando controlo de poeiras, gases, ruído ocupacional e produtos químicos.',
        'Auditorias preventivas e planos de resposta a emergências reduzem acidentes e protegem simultaneamente equipas e ecossistemas adjacentes.',
      ],
      en: [
        'Modern environmental management goes hand in hand with Occupational Health and Safety (OHS), controlling dust, gases, workplace noise, and chemical exposure.',
        'Preventive audits and emergency response plans cut incident rates while safeguarding both personnel and surrounding ecosystems.',
      ],
      zh: [
        '現代環境管理與職業安全衛生密不可分，同步管控粉塵、氣體、作業噪音與化學品暴露風險。',
        '透過預防性稽核與緊急應變計畫，可同時守護第一線人員安全與廠區周邊生態。',
      ],
    },
    biosferaAction: {
      pt: 'Elaboramos Planos de Higiene, Saúde e Segurança no Trabalho (PHST) e realizamos medições acústicas e de gases em instalações industriais.',
      en: 'We prepare Occupational Health & Safety Plans (OHSP) and conduct acoustic and multi-gas monitoring inside industrial facilities.',
      zh: '我們編製職業安全衛生計畫 (PHST) 並執行工業廠區噪音與氣體實測監測。',
    },
  },

  // MAIO (5)
  {
    id: 'efem-05-17-reciclagem',
    month: 5,
    day: 17,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/33_2787763e.jpg',
    imageAlt: {
      pt: 'Vistoria a parque industrial, armazenagem e gestão selectiva de resíduos pela BIOSFERA',
      en: 'BIOSFERA inspection of industrial storage and selective waste management',
      zh: 'BIOSFERA 稽核工業園區倉儲與廢棄物分類管理現場',
    },
    theme: {
      pt: 'Economia Circular & Resíduos',
      en: 'Circular Economy & Waste',
      zh: '循環經濟與資源回收',
    },
    title: {
      pt: 'Dia Mundial da Reciclagem',
      en: 'World Recycling Day',
      zh: '世界回收日',
    },
    newsHeadline: {
      pt: 'Segregação na origem e valorização de resíduos impulsionam a economia circular em Angola',
      en: 'Source segregation and waste recovery accelerate circular economy practices in Angola',
      zh: '源頭分類與廢棄物資源化加速安哥拉循環經濟發展',
    },
    summary: {
      pt: 'Instituído pela UNESCO a 17 de Maio, promove os princípios de Reduzir, Reutilizar e Reciclar, diminuindo a deposição em aterro e assegurando rastreabilidade.',
      en: 'Instituted by UNESCO on May 17, championing Reduce, Reuse, and Recycle principles to divert waste from landfills with full traceability.',
      zh: '聯合國教科文組織 5 月 17 日倡議減量、重複使用與回收原則，減少掩埋依賴並建立完整追溯機制。',
    },
    body: {
      pt: [
        'A correcta separação de plásticos, metais, papel/cartão, óleos usados e resíduos perigosos permite aumentar significativamente as taxas de valorização empresarial.',
        'Um Plano de Gestão de Resíduos (PGR) bem implementado transforma um passivo operacional em eficiência logística e plena conformidade perante a ANR.',
      ],
      en: [
        'Properly separating plastics, metals, paper/cardboard, used oils, and hazardous streams substantially raises corporate recovery rates.',
        'A well-executed Waste Management Plan (PGR) converts operational liability into logistics efficiency and full compliance with ANR standards.',
      ],
      zh: [
        '落實塑膠、金屬、紙類、廢油與有害廢棄物分類，可大幅提升企業廢棄物資源化比率。',
        '妥善執行的廢棄物管理計畫 (PGR) 能將營運負擔轉化為物流效率並完全符合國家廢棄物局規範。',
      ],
    },
    biosferaAction: {
      pt: 'Concebemos e acompanhamos Planos de Gestão de Resíduos (PGR) industriais, de construção e hospitalares com indicadores trimestrais.',
      en: 'We design and oversee industrial, construction, and clinical Waste Management Plans (PGR) backed by quarterly tracking metrics.',
      zh: '我們規劃並輔導工業、營建與醫療廢棄物管理計畫 (PGR)，搭配季度量化績效追蹤。',
    },
  },
  {
    id: 'efem-05-22-biodiversidade',
    month: 5,
    day: 22,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0295_6ccf55cd.jpg',
    imageAlt: {
      pt: 'Avaliação directa de cobertura vegetal, habitats naturais e diversidade biológica em campo',
      en: 'Direct field assessment of vegetation cover, natural habitats, and biological diversity',
      zh: '現場查核自然棲地植被覆蓋與生物多樣性現況',
    },
    theme: {
      pt: 'Biodiversidade',
      en: 'Biodiversity',
      zh: '生物多樣性',
    },
    title: {
      pt: 'Dia Internacional da Diversidade Biológica',
      en: 'International Day for Biological Diversity',
      zh: '國際生物多樣性日',
    },
    newsHeadline: {
      pt: 'Conservação da diversidade biológica como critério técnico nos Estudos de Impacte Ambiental',
      en: 'Biological diversity conservation as a core technical criterion in Environmental Impact Assessments',
      zh: '生物多樣性保育成為環境影響評估關鍵技術準則',
    },
    summary: {
      pt: 'Celebrado a 22 de Maio pela ONU, reforça a urgência de travar a perda de habitats e proteger espécies endémicas através de estudos ecológicos rigorosos.',
      en: 'Marked on May 22 by the UN, reinforcing the urgency of halting habitat loss and protecting endemic species through sound ecological studies.',
      zh: '聯合國 5 月 22 日強調透過嚴謹生態調查遏止棲地流失，守護原生與特有物種。',
    },
    body: {
      pt: [
        'A biodiversidade sustenta serviços ecossistémicos indispensáveis, desde a polinização agrícola até à regulação climática e purificação das águas.',
        'Avaliar impactes cumulativos sobre a fauna e a flora permite desenhar medidas de compensação ecológica proporcionais e cientificamente fundamentadas.',
      ],
      en: [
        'Biodiversity underpins essential ecosystem services, from agricultural pollination to climate regulation and water purification.',
        'Evaluating cumulative impacts on fauna and flora enables proportionate, science-based ecological mitigation and offsetting.',
      ],
      zh: [
        '生物多樣性支撐農業授粉、氣候調節與水質淨化等不可或缺的生態系服務。',
        '評估對動植物的累積性影響，有助於擬定具科學依據的生態減緩與補償方案。',
      ],
    },
    biosferaAction: {
      pt: 'A equipa multidisciplinar da BIOSFERA realiza caracterizações biofísicas e planos de conservação em todo o território angolano.',
      en: 'BIOSFERA’s multidisciplinary team delivers biophysical characterizations and conservation plans across Angola.',
      zh: 'BIOSFERA 跨領域團隊於安哥拉全國執行生物物理現況調查與生態保育規劃。',
    },
  },

  // JUNHO (6)
  {
    id: 'efem-06-05-dia-mundial-ambiente',
    month: 6,
    day: 5,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/retificado_85b5547b.jpg',
    imageAlt: {
      pt: 'Consultores ambientais da BIOSFERA em acção de protecção e licenciamento ambiental',
      en: 'BIOSFERA environmental consultants conducting field environmental protection assessments',
      zh: 'BIOSFERA 環境顧問團隊於安哥拉執行環境保護評估作業',
    },
    theme: {
      pt: 'Efeméride Global · ONU',
      en: 'Global Observance · UN',
      zh: '聯合國世界環境日',
    },
    title: {
      pt: 'Dia Mundial do Ambiente',
      en: 'World Environment Day',
      zh: '世界環境日',
    },
    newsHeadline: {
      pt: '5 de Junho mobiliza instituições e empresas para a restauração ecológica e prevenção da poluição',
      en: 'June 5 mobilizes institutions and companies around ecological restoration and pollution prevention',
      zh: '6 月 5 日號召各界攜手推動生態復育與污染防治行動',
    },
    summary: {
      pt: 'Principal data ambiental das Nações Unidas (PNUMA), promovendo acções globais de combate à poluição por plásticos, recuperação de ecossistemas e conformidade ambiental.',
      en: 'The United Nations’ flagship environmental day (UNEP), driving worldwide action against plastic pollution, ecosystem restoration, and compliance.',
      zh: '聯合國環境署最重要之年度環保紀念日，推動全球減塑、生態復育與環境法規落實。',
    },
    body: {
      pt: [
        'Celebrado desde 1973 a 5 de Junho, o Dia Mundial do Ambiente constitui o maior fórum global de mobilização para a defesa do planeta.',
        'Para o sector empresarial em Angola, a data é uma oportunidade para rever metas anuais de gestão ambiental, auditar processos produtivos e comunicar resultados transparentes às partes interessadas.',
      ],
      en: [
        'Celebrated every June 5 since 1973, World Environment Day is the largest global platform for environmental awareness and action.',
        'For Angolan enterprises, it offers a timely milestone to review annual environmental targets, audit production sites, and share transparent progress with stakeholders.',
      ],
      zh: [
        '自 1973 年起每年 6 月 5 日紀念的世界環境日，是全球最具影響力的環境保護倡議平台。',
        '對安哥拉企業而言，這是檢視年度環保目標、盤點生產稽核成果並向利害關係人展現永續承諾的重要契機。',
      ],
    },
    biosferaAction: {
      pt: 'Acompanhamos empresas em todo o ciclo de licenciamento, auditoria e melhoria contínua do desempenho ambiental.',
      en: 'We partner with enterprises across the entire permitting, auditing, and continuous environmental improvement lifecycle.',
      zh: '我們全程陪伴企業完成環境許可、合規稽核與環境績效持續精進。',
    },
  },
  {
    id: 'efem-06-08-oceanos',
    month: 6,
    day: 8,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2025-04-14_at_12.01.45_10e01d11.jpeg',
    imageAlt: {
      pt: 'Monitorização ambiental da BIOSFERA em zona costeira atlântica de Angola',
      en: 'BIOSFERA environmental monitoring along Angola’s Atlantic coastal zone',
      zh: 'BIOSFERA 於安哥拉大西洋海岸帶執行環境監測作業',
    },
    theme: {
      pt: 'Oceanos & Zona Costeira',
      en: 'Oceans & Coastal Zone',
      zh: '海洋與海岸帶管理',
    },
    title: {
      pt: 'Dia Mundial dos Oceanos',
      en: 'World Oceans Day',
      zh: '世界海洋日',
    },
    newsHeadline: {
      pt: 'Gestão ambiental portuária e protecção da faixa costeira atlântica de Angola',
      en: 'Port environmental management and safeguarding Angola’s Atlantic coastline',
      zh: '強化港口環境管理，守護安哥拉大西洋海岸線生態',
    },
    summary: {
      pt: 'Assinalado a 8 de Junho, sublinha a relevância dos mais de 1.600 km de costa angolana na economia azul, logística portuária sustentável e controlo da poluição marinha.',
      en: 'Marked on June 8, spotlighting Angola’s 1,600+ km coastline, blue economy stewardship, sustainable port operations, and marine pollution control.',
      zh: '6 月 8 日聚焦安哥拉逾 1,600 公里海岸線之藍色經濟、永續港口營運與海洋污染防制。',
    },
    body: {
      pt: [
        'Com uma extensa costa atlântica e terminais portuários estratégicos, Angola enfrenta o desafio de conciliar tráfego marítimo e pescas com a integridade dos ecossistemas marinhos.',
        'Planos de contingência contra derrames, gestão de resíduos portuários e monitorização costeira são instrumentos essenciais para a protecção do oceano.',
      ],
      en: [
        'With an extensive Atlantic coastline and strategic port terminals, Angola balances maritime trade and fisheries with marine ecosystem integrity.',
        'Spill contingency plans, port waste management, and coastal monitoring are essential safeguards for ocean health.',
      ],
      zh: [
        '擁有綿長大西洋海岸與戰略港口的安哥拉，須在航運漁業發展與海洋生態保護間取得平衡。',
        '溢油應變計畫、港口廢棄物管理與海岸監測是守護海洋健康的必要防線。',
      ],
    },
    biosferaAction: {
      pt: 'Possuímos experiência comprovada em estudos ambientais, licenciamento e monitorização em portos, terminais e projectos costeiros.',
      en: 'We bring proven expertise in environmental assessments, permitting, and monitoring for ports, terminals, and coastal facilities.',
      zh: '我們在港口、碼頭及海岸設施之環境評估、許可申辦與監測領域具備豐富實績。',
    },
  },
  {
    id: 'efem-06-17-desertificacao',
    month: 6,
    day: 17,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-04-27_at_13.48.32__1__094d5e3f.jpg',
    imageAlt: {
      pt: 'Fiscalização ambiental de solos, erosão e plataformas de obra em Angola',
      en: 'Environmental oversight of soils, erosion control, and earthworks in Angola',
      zh: '安哥拉整地工程水土保持與環境合規現場查核',
    },
    theme: {
      pt: 'Solos & Resiliência Climática',
      en: 'Land & Climate Resilience',
      zh: '土地防沙與抗旱韌性',
    },
    title: {
      pt: 'Dia Mundial de Combate à Desertificação e à Seca',
      en: 'World Day to Combat Desertification and Drought',
      zh: '世界防治荒漠化和乾旱日',
    },
    newsHeadline: {
      pt: 'Conservação de solos e gestão hídrica em zonas semi-áridas do sul de Angola',
      en: 'Soil conservation and water stewardship across semi-arid regions of southern Angola',
      zh: '加強安哥拉南部半乾旱地區水土保持與抗旱治理',
    },
    summary: {
      pt: 'Proclamado pela ONU a 17 de Junho, promove práticas sustentáveis de uso da terra, prevenção da erosão e adaptação climática em regiões vulneráveis à seca.',
      en: 'Observed by the UN on June 17, advancing sustainable land use, erosion prevention, and climate adaptation in drought-prone territories.',
      zh: '聯合國 6 月 17 日倡導永續土地利用、水土流失防治與易旱地區氣候調適作為。',
    },
    body: {
      pt: [
        'A degradação do solo e os episódios recorrentes de seca no sul de Angola tornam prioritária a gestão responsável da cobertura vegetal e das reservas hídricas.',
        'Projectos agrícolas, rodoviários e mineiros devem incorporar drenagem controlada, estabilização de taludes e medidas de conservação do solo orgânico.',
      ],
      en: [
        'Soil degradation and recurring droughts in southern Angola make responsible vegetation cover and water reserve management a top priority.',
        'Agricultural, road, and mining developments should integrate controlled drainage, slope stabilization, and topsoil conservation measures.',
      ],
      zh: [
        '安哥拉南部的土地退化與反覆乾旱使植被保護與水資源調蓄成為當務之急。',
        '農業、道路與礦業開發均應整合排水控管、邊坡穩定與表土保存措施。',
      ],
    },
    biosferaAction: {
      pt: 'Desenvolvemos diagnósticos pedológicos, amostragem de solos e planos de mitigação contra erosão e degradação.',
      en: 'We perform soil diagnostics, field sampling, and erosion-mitigation management plans.',
      zh: '我們提供土壤診斷、現場採樣與水土流失減緩管理方案。',
    },
  },

  // JULHO (7)
  {
    id: 'efem-07-03-sem-sacos-plastico',
    month: 7,
    day: 3,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/42_30a6c71c.jpg',
    imageAlt: {
      pt: 'Vistoria ambiental da BIOSFERA a bacias de contenção e prevenção de resíduos sólidos',
      en: 'BIOSFERA environmental inspection of retention basins and solid waste controls',
      zh: 'BIOSFERA 現場查核防溢設施與固體廢棄物防治措施',
    },
    theme: {
      pt: 'Redução de Plásticos',
      en: 'Plastic Reduction',
      zh: '減塑行動',
    },
    title: {
      pt: 'Dia Internacional Sem Sacos de Plástico',
      en: 'International Plastic Bag Free Day',
      zh: '國際無塑膠袋日',
    },
    newsHeadline: {
      pt: 'Substituição de plásticos de uso único e gestão responsável de embalagens no comércio e indústria',
      en: 'Phasing out single-use plastics and improving packaging stewardship across retail and industry',
      zh: '推動商業與製造業減少一次性塑膠並優化包材回收管理',
    },
    summary: {
      pt: 'Assinalado a 3 de Julho, incentiva organizações e consumidores a reduzir plásticos descartáveis que obstruem drenagens urbanas e poluem cursos de água.',
      en: 'Observed on July 3, encouraging organizations and citizens to reduce disposable plastics that clog urban drains and pollute waterways.',
      zh: '7 月 3 日呼籲企業與民眾減少一次性塑膠袋，降低都市排水阻塞與河川海洋污染。',
    },
    body: {
      pt: [
        'Os plásticos descartáveis representam uma parcela crítica dos resíduos sólidos urbanos, com impactos directos nos sistemas de drenagem e na fauna marinha.',
        'Empresas comerciais e industriais podem liderar pelo exemplo através de políticas internas de redução de embalagens e parcerias com operadores de reciclagem.',
      ],
      en: [
        'Single-use plastics make up a critical fraction of urban waste, directly affecting stormwater drainage and marine wildlife.',
        'Commercial and industrial operators can lead through internal packaging-reduction policies and licensed recycling partnerships.',
      ],
      zh: [
        '一次性塑膠占都市固體廢棄物相當比例，直接衝擊排水系統並危害海洋生物。',
        '企業可透過內部減量包材政策與合法回收合作夥伴，率先樹立減塑典範。',
      ],
    },
    biosferaAction: {
      pt: 'Ajudamos empresas a mapear fluxos de embalagens e a implementar metas práticas de redução nos seus PGR.',
      en: 'We help companies map packaging waste streams and set actionable reduction targets in their PGRs.',
      zh: '我們協助企業盤點包材廢棄物流向，並於 PGR 中訂定具體減量目標。',
    },
  },
  {
    id: 'efem-07-26-mangais',
    month: 7,
    day: 26,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0258_161e3e28.jpg',
    imageAlt: {
      pt: 'Equipa da BIOSFERA em levantamento ecológico e hídrico no estuário da Barra do Kwanza',
      en: 'BIOSFERA team performing ecological and water baseline surveys near Barra do Kwanza mangroves',
      zh: 'BIOSFERA 團隊於寬扎河口紅樹林與河川濕地執行生態調查',
    },
    theme: {
      pt: 'Ecossistemas Costeiros',
      en: 'Coastal Ecosystems',
      zh: '紅樹林生態保育',
    },
    title: {
      pt: 'Dia Internacional para a Conservação do Ecossistema de Mangais',
      en: 'International Day for the Conservation of the Mangrove Ecosystem',
      zh: '國際保護紅樹林生態系統日',
    },
    newsHeadline: {
      pt: 'Mangais de Angola como barreira natural contra erosão costeira e sumidouro de carbono azul',
      en: 'Angola’s mangroves as natural coastal erosion barriers and vital blue-carbon sinks',
      zh: '安哥拉紅樹林作為海岸防蝕屏障與藍碳匯的重要價值',
    },
    summary: {
      pt: 'Proclamado pela UNESCO a 26 de Julho, destaca a protecção dos mangais em estuários como o Kwanza, Luanda e Zaire, essenciais para a pesca e protecção costeira.',
      en: 'Proclaimed by UNESCO for July 26, underscoring the protection of mangroves along the Kwanza, Luanda, and Zaire estuaries for fisheries and coastal defense.',
      zh: '聯合國教科文組織 7 月 26 日強調保護寬扎河口、羅安達與薩伊省等紅樹林濕地，維繫漁業與海岸防護。',
    },
    body: {
      pt: [
        'Os ecossistemas de mangal armazenam grandes volumes de carbono azul, protegem a linha de costa da erosão e servem de berçário natural para diversas espécies marinhas.',
        'Intervenções junto a estuários exigem delimitação rigorosa de faixas de protecção e monitorização contínua da salinidade e qualidade das águas.',
      ],
      en: [
        'Mangrove ecosystems store vast quantities of blue carbon, buffer shorelines from erosion, and serve as vital nurseries for marine species.',
        'Activities near estuaries require strict buffer demarcation and ongoing monitoring of salinity and water quality.',
      ],
      zh: [
        '紅樹林能儲存大量藍碳、減緩海岸侵蝕，更是眾多海洋生物的重要育幼棲地。',
        '鄰近河口的開發與營運須嚴格劃設保護緩衝帶，並持續監測鹽度與水質變化。',
      ],
    },
    biosferaAction: {
      pt: 'Executamos mapeamento aéreo por drone, caracterização ecológica de mangais e monitorização costeira especializada.',
      en: 'We deliver drone aerial mapping, mangrove ecological surveys, and specialized coastal monitoring.',
      zh: '我們提供無人機航測繪圖、紅樹林生態現況調查與專業海岸監測服務。',
    },
  },

  // AGOSTO (8)
  {
    id: 'efem-08-10-biocombustiveis',
    month: 8,
    day: 10,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/14_54d76938.jpg',
    imageAlt: {
      pt: 'Medição de emissões e gases atmosféricos industriais com monitor multigás da BIOSFERA',
      en: 'Industrial emissions and ambient gas verification with a BIOSFERA multi-gas monitor',
      zh: 'BIOSFERA 使用複合式氣體監測儀執行工業排放檢測',
    },
    theme: {
      pt: 'Transição Energética',
      en: 'Energy Transition',
      zh: '潔淨燃料與轉型',
    },
    title: {
      pt: 'Dia Mundial do Biocombustível e Energias Limpas',
      en: 'World Biofuel & Clean Energy Day',
      zh: '世界生質燃料與潔淨能源日',
    },
    newsHeadline: {
      pt: 'Alternativas energéticas mais limpas e controlo de emissões em frotas e unidades industriais',
      en: 'Cleaner energy alternatives and emissions controls across industrial fleets and facilities',
      zh: '推動工業車隊與廠區導入低碳能源及排放管控',
    },
    summary: {
      pt: 'Celebrado a 10 de Agosto, estimula o debate sobre combustíveis de menor intensidade carbónica, manutenção preventiva de motores e redução de emissões atmosféricas.',
      en: 'Marked on August 10, advancing lower-carbon fuel alternatives, preventive engine maintenance, and atmospheric emissions cuts.',
      zh: '8 月 10 日倡議低碳替代燃料、設備預防性保養及減少大氣污染物排放。',
    },
    body: {
      pt: [
        'A diversificação energética e o controlo rigoroso de emissões em caldeiras, geradores e frotas pesadas são determinantes para melhorar a qualidade do ar em polos industriais.',
        'Inventários de emissões e medições periódicas de gases permitem priorizar investimentos com maior retorno ambiental e financeiro.',
      ],
      en: [
        'Energy diversification and strict emissions monitoring across boilers, generators, and heavy fleets are decisive for air quality in industrial zones.',
        'Emissions inventories and periodic gas monitoring help prioritize investments with the strongest environmental and financial return.',
      ],
      zh: [
        '能源多元化與嚴格監測鍋爐、發電機及重型車隊排放，是改善工業區空氣品質的關鍵。',
        '建立排放清冊與定期氣體檢測，能協助企業精準投入最具環保與財務效益的改善措施。',
      ],
    },
    biosferaAction: {
      pt: 'Realizamos monitorização de emissões atmosféricas e qualidade do ar com estações portáteis calibradas.',
      en: 'We conduct atmospheric emissions and ambient air quality monitoring using calibrated portable stations.',
      zh: '我們使用經校準之可攜式監測站執行大氣排放與環境空氣品質檢測。',
    },
  },
  {
    id: 'efem-08-12-juventude-clima',
    month: 8,
    day: 12,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/111_e7a0d7a9.jpg',
    imageAlt: {
      pt: 'Equipa multidisciplinar da BIOSFERA em coordenação técnica na sede do Kilamba em Luanda',
      en: 'BIOSFERA multidisciplinary specialists collaborating at headquarters in Kilamba, Luanda',
      zh: 'BIOSFERA 跨專業新生代顧問團隊於羅安達基蘭巴總部研討',
    },
    theme: {
      pt: 'Acção Climática & Futuro',
      en: 'Climate Action & Youth',
      zh: '青年氣候行動',
    },
    title: {
      pt: 'Dia Internacional da Juventude pela Acção Ambiental',
      en: 'International Youth Day for Environmental Action',
      zh: '國際青年日與環境行動',
    },
    newsHeadline: {
      pt: 'Formação de novos quadros angolanos impulsiona a engenharia e consultoria ambiental',
      en: 'Developing young Angolan talent strengthens environmental engineering and consultancy',
      zh: '培育安哥拉新生代專業人才，厚植環境工程與顧問量能',
    },
    summary: {
      pt: 'Assinalado a 12 de Agosto pela ONU, destaca o papel dos jovens especialistas em engenharia ambiental, geociências e inovação sustentável para o futuro de Angola.',
      en: 'Marked by the UN on August 12, celebrating young specialists in environmental engineering, geosciences, and sustainable innovation shaping Angola’s future.',
      zh: '聯合國 8 月 12 日肯定青年環境工程、地科與永續創新人才對安哥拉未來發展的貢獻。',
    },
    body: {
      pt: [
        'A transição para uma economia mais verde em Angola depende directamente da capacitação de jovens técnicos em avaliação de impacte, sistemas GIS, monitorização laboratorial e gestão de resíduos.',
        'Investir em estágios supervisionados e rigor metodológico constrói capacidade técnica nacional duradoura.',
      ],
      en: [
        'Angola’s shift toward a greener economy depends directly on training young specialists in impact assessment, GIS mapping, lab monitoring, and waste management.',
        'Investing in supervised field practice and methodological rigor builds lasting national technical capacity.',
      ],
      zh: [
        '安哥拉邁向綠色經濟有賴培育青年技術人才掌握環評、GIS 空間分析、實驗室監測與廢棄物管理實務。',
        '投入實地實習指導與嚴謹方法訓練，有助於建立長遠的本土環境技術實力。',
      ],
    },
    biosferaAction: {
      pt: 'A BIOSFERA investe continuamente na formação técnica da sua equipa multidisciplinar e acolhe candidaturas de talentos na área ambiental.',
      en: 'BIOSFERA continuously invests in upskilling its multidisciplinary team and welcomes emerging environmental professionals.',
      zh: 'BIOSFERA 持續投資跨領域團隊培訓，並歡迎優秀環境專業人才加入。',
    },
  },

  // SETEMBRO (9)
  {
    id: 'efem-09-07-ar-limpo',
    month: 9,
    day: 7,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/23_1d4ec0d2.jpg',
    imageAlt: {
      pt: 'Calibração de estação microclimática de qualidade do ar YF-IAQM-V1 pela BIOSFERA',
      en: 'BIOSFERA calibrating the YF-IAQM-V1 portable air quality monitoring station',
      zh: 'BIOSFERA 團隊校準 YF-IAQM-V1 空氣品質監測站',
    },
    theme: {
      pt: 'Qualidade do Ar',
      en: 'Air Quality',
      zh: '空氣品質治理',
    },
    title: {
      pt: 'Dia Internacional do Ar Limpo para Céus Azuis',
      en: 'International Day of Clean Air for Blue Skies',
      zh: '國際清潔空氣藍天日',
    },
    newsHeadline: {
      pt: 'Controlo de partículas PM2.5/PM10 e gases atmosféricos em zonas industriais e urbanas',
      en: 'Monitoring PM2.5/PM10 particulates and ambient gases across industrial and urban corridors',
      zh: '強化工業與都市區域 PM2.5／PM10 懸浮微粒及氣體監測',
    },
    summary: {
      pt: 'Instituído pela ONU a 7 de Setembro, chama a atenção para o impacto da poluição atmosférica na saúde pública e a necessidade de monitorização contínua da qualidade do ar.',
      en: 'Established by the UN for September 7, highlighting air pollution’s public-health impact and the need for continuous air quality tracking.',
      zh: '聯合國訂定 9 月 7 日，提醒空氣污染對公共健康的威脅並推動常態化空氣品質監測。',
    },
    body: {
      pt: [
        'A medição rigorosa de material particulado (PM2.5 e PM10), gases de combustão e compostos orgânicos voláteis é indispensável em indústrias, pedreiras, portos e grandes obras.',
        'Medidas simples como aspersão de vias de obra, filtros industriais e manutenção preventiva garantem conformidade com os limites legais.',
      ],
      en: [
        'Accurate monitoring of particulate matter (PM2.5 and PM10), combustion gases, and VOCs is essential across plants, quarries, ports, and major civil works.',
        'Practical controls such as haul-road dust suppression, industrial filtration, and preventive maintenance maintain full regulatory compliance.',
      ],
      zh: [
        '在工廠、採石場、港口與大型工程現場精準監測懸浮微粒 (PM2.5/PM10)、燃燒氣體與揮發性有機物至關重要。',
        '搭配施工灑水抑塵、工業過濾設備與定期保養，即可穩定符合法規排放標準。',
      ],
    },
    biosferaAction: {
      pt: 'Dispomos de estações portáteis de monitorização atmosférica e detectores multigás para campanhas regulamentares de RMA.',
      en: 'We operate portable atmospheric monitoring stations and multi-gas detectors for regulatory EMR campaigns.',
      zh: '我們配備可攜式大氣監測站與複合式氣體偵測儀，執行合規環境監測任務。',
    },
  },
  {
    id: 'efem-09-16-camada-ozono',
    month: 9,
    day: 16,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2025-04-14_at_12.01.36__2__93e4a2b8.jpeg',
    imageAlt: {
      pt: 'Estação atmosférica da BIOSFERA em verificação regulamentar de emissões em Luanda',
      en: 'BIOSFERA atmospheric monitoring station performing regulatory emissions checks in Luanda',
      zh: 'BIOSFERA 於羅安達部署大氣監測設備檢核空氣排放合規',
    },
    theme: {
      pt: 'Atmosfera & Clima',
      en: 'Atmosphere & Climate',
      zh: '臭氧層保護',
    },
    title: {
      pt: 'Dia Internacional para a Preservação da Camada de Ozono',
      en: 'International Day for the Preservation of the Ozone Layer',
      zh: '國際保護臭氧層日',
    },
    newsHeadline: {
      pt: 'Gestão segura de gases refrigerantes e cumprimento do Protocolo de Montreal na indústria',
      en: 'Safe refrigerant management and Montreal Protocol alignment across industry',
      zh: '落實冷媒安全管理並接軌蒙特婁議定書國際規範',
    },
    summary: {
      pt: 'Assinalado a 16 de Setembro, celebra o sucesso do Protocolo de Montreal e promove a eliminação responsável de substâncias que empobrecem o ozono e gases fluorados.',
      en: 'Observed on September 16, celebrating the Montreal Protocol and guiding responsible phase-out of ozone-depleting substances and F-gases.',
      zh: '9 月 16 日紀念蒙特婁議定書成就，推動企業妥善淘汰破壞臭氧層物質與含氟溫室氣體。',
    },
    body: {
      pt: [
        'Sistemas de refrigeração industrial, câmaras frigoríficas e equipamentos de climatização requerem controlo rigoroso de fugas e encaminhamento certificado de gases em fim de vida.',
        'A conformidade com compromissos internacionais reforça a segurança operacional e reduz a pegada climática das empresas.',
      ],
      en: [
        'Industrial refrigeration, cold storage, and HVAC equipment require strict leak prevention and certified end-of-life gas recovery.',
        'Aligning with international protocols strengthens operational safety while shrinking corporate climate footprints.',
      ],
      zh: [
        '工業冷凍設備、冷鏈倉儲與大型空調須嚴密防止冷媒洩漏並委託合格單位回收處理。',
        '遵循國際公約不僅提升設備安全，亦能同步降低企業溫室氣體足跡。',
      ],
    },
    biosferaAction: {
      pt: 'Avaliamos a gestão de substâncias controladas e resíduos perigosos em auditorias ambientais industriais.',
      en: 'We assess controlled-substance handling and hazardous waste compliance during industrial environmental audits.',
      zh: '我們於工業環境稽核中全面檢視列管化學物質與有害廢棄物合規管理。',
    },
  },
  {
    id: 'efem-09-20-limpeza-mundial',
    month: 9,
    day: 20,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_15.45.32_6f7a3d70.jpeg',
    imageAlt: {
      pt: 'Consultora ambiental da BIOSFERA equipada com EPI em mobilização de campo em Luanda',
      en: 'BIOSFERA environmental consultant in full PPE mobilizing for field operations in Luanda',
      zh: 'BIOSFERA 環境顧問穿戴完整防護裝備於羅安達展開現場任務',
    },
    theme: {
      pt: 'Resíduos & Saneamento',
      en: 'Waste & Cleanups',
      zh: '世界清潔日',
    },
    title: {
      pt: 'Dia Mundial da Limpeza (World Cleanup Day)',
      en: 'World Cleanup Day',
      zh: '世界清潔日',
    },
    newsHeadline: {
      pt: 'Mobilização comunitária e empresarial para erradicar resíduos mal encaminhados',
      en: 'Community and corporate mobilization to tackle mismanaged solid waste',
      zh: '串聯企業與社區力量，消除不當棄置固體廢棄物',
    },
    summary: {
      pt: 'Reconhecido oficialmente pela ONU a 20 de Setembro, incentiva campanhas de limpeza costeira e urbana aliadas a soluções permanentes de recolha selectiva.',
      en: 'Officially recognized by the UN for September 20, combining coastal and urban cleanups with permanent selective-collection systems.',
      zh: '聯合國正式訂定 9 月 20 日為世界清潔日，結合淨灘、都市清潔與常態分類回收機制。',
    },
    body: {
      pt: [
        'Mais do que acções pontuais de recolha, o Dia Mundial da Limpeza reforça a necessidade de sistemas estruturados de gestão de resíduos desde a fonte produtora até ao destino final licenciado.',
        'Empresas que envolvem colaboradores em iniciativas ambientais fortalecem a cultura interna de sustentabilidade e a relação com as comunidades vizinhas.',
      ],
      en: [
        'Beyond one-day cleanups, World Cleanup Day emphasizes structured waste systems from point of generation to licensed recovery or disposal.',
        'Companies engaging staff in environmental initiatives strengthen internal sustainability culture and community relations.',
      ],
      zh: [
        '除淨灘清潔外，世界清潔日更強調建立從源頭分類至合法處置的完整廢棄物管理體系。',
        '企業帶領員工參與環境公益行動，能同時凝聚內部永續文化與在地社區向心力。',
      ],
    },
    biosferaAction: {
      pt: 'Apoiamos organizações na implantação de sistemas de recolha selectiva, auditoria a operadores de resíduos e campanhas de sensibilização.',
      en: 'We guide organizations on selective-collection rollout, waste-operator vetting, and staff awareness campaigns.',
      zh: '我們協助企業建置分類回收制度、稽核清運廠商資格並規劃員工宣導活動。',
    },
  },

  // OUTUBRO (10)
  {
    id: 'efem-10-13-reducao-desastres',
    month: 10,
    day: 13,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2025-04-14_at_12.01.40_44321e54.jpeg',
    imageAlt: {
      pt: 'Operação segura de campo com arnês e linha de vida em canal de drenagem pela BIOSFERA',
      en: 'Safe field sampling with safety harness and lifeline along a drainage channel by BIOSFERA',
      zh: 'BIOSFERA 團隊配戴安全吊帶於排水渠道執行防風險採樣作業',
    },
    theme: {
      pt: 'Gestão de Riscos & Emergências',
      en: 'Risk & Emergency Management',
      zh: '災害風險減緩',
    },
    title: {
      pt: 'Dia Internacional para a Redução do Risco de Desastres',
      en: 'International Day for Disaster Risk Reduction',
      zh: '國際減災日',
    },
    newsHeadline: {
      pt: 'Planos de emergência ambiental e prevenção de derrames protegem pessoas e ecossistemas',
      en: 'Environmental emergency plans and spill prevention protect communities and ecosystems',
      zh: '完善環境緊急應變與洩漏預防計畫，守護人員與生態安全',
    },
    summary: {
      pt: 'Assinalado a 13 de Outubro pela ONU, reforça a preparação preventiva contra cheias, incêndios industriais, derrames químicos e riscos geotécnicos.',
      en: 'Observed on October 13 by the UN, strengthening preparedness against floods, industrial fires, chemical spills, and geotechnical hazards.',
      zh: '聯合國 10 月 13 日強調針對洪澇、工業火災、化學品洩漏與地工風險落實事前預防準備。',
    },
    body: {
      pt: [
        'A prevenção é sempre menos onerosa e mais eficaz do que a remediação de acidentes ambientais graves.',
        'Análises de risco ambiental, bacias de contenção estanques e simulacros periódicos de resposta a derrames são componentes indispensáveis de qualquer instalação industrial.',
      ],
      en: [
        'Prevention is always far less costly and more effective than remediating severe environmental accidents.',
        'Environmental risk assessments, bunded secondary containment, and periodic spill-response drills are indispensable across industrial facilities.',
      ],
      zh: [
        '事前預防的成本與效益永遠遠勝於重大環境污染事故後的整治復原。',
        '環境風險評估、防溢堤二次防漏設施與定期洩漏演練，是工業廠區不可或缺的安全標準。',
      ],
    },
    biosferaAction: {
      pt: 'Desenvolvemos Planos de Prevenção e Resposta a Emergências Ambientais integrados aos PGA e PHST.',
      en: 'We develop Environmental Emergency Prevention and Response Plans integrated into EMPs and OHSPs.',
      zh: '我們整合 PGA 與 PHST 體系，為客戶編製環境緊急事故預防與應變計畫。',
    },
  },
  {
    id: 'efem-10-24-alteracoes-climaticas',
    month: 10,
    day: 24,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0127_eb23bc5c.jpg',
    imageAlt: {
      pt: 'Monitorização integrada de gases e controlo aéreo ambiental em campo pela BIOSFERA',
      en: 'Integrated multi-gas and unmanned aerial environmental monitoring by BIOSFERA',
      zh: 'BIOSFERA 執行複合氣體檢測與無人機環境監測整合任務',
    },
    theme: {
      pt: 'Clima & Descarbonização',
      en: 'Climate & Decarbonization',
      zh: '氣候行動與減碳',
    },
    title: {
      pt: 'Dia Internacional contra as Alterações Climáticas',
      en: 'International Day of Climate Action',
      zh: '國際氣候行動日',
    },
    newsHeadline: {
      pt: 'Adaptação climática e redução da intensidade carbónica nas operações empresariais',
      en: 'Climate adaptation and lowering carbon intensity across corporate operations',
      zh: '企業加速推動氣候調適策略與營運碳強度減量',
    },
    summary: {
      pt: 'Celebrado a 24 de Outubro, mobiliza governos e empresas para reduzir emissões de gases com efeito de estufa e adaptar infra-estruturas a eventos climáticos extremos.',
      en: 'Marked on October 24, mobilizing governments and businesses to cut greenhouse gas emissions and adapt infrastructure to climate extremes.',
      zh: '10 月 24 日呼籲各國政府與企業削減溫室氣體排放，並強化基礎設施對極端氣候的調適能力。',
    },
    body: {
      pt: [
        'As alterações climáticas afectam directamente padrões de precipitação, disponibilidade hídrica e resiliência de infra-estruturas em toda a África Austral.',
        'Medir a pegada ambiental, optimizar processos energéticos e incorporar análises de risco climático nos novos investimentos garante sustentabilidade de longo prazo.',
      ],
      en: [
        'Climate change directly impacts rainfall patterns, water availability, and infrastructure resilience across Southern Africa.',
        'Measuring environmental footprints, optimizing energy use, and factoring climate risk into new investments secures long-term resilience.',
      ],
      zh: [
        '氣候變遷已直接影響南部非洲的降雨型態、水資源供應與基礎建設韌性。',
        '盤點環境足跡、提升能源效率並將氣候風險納入新投資評估，方能確保長期永續經營。',
      ],
    },
    biosferaAction: {
      pt: 'Apoiamos organizações na definição de metas climáticas, eficiência operacional e conformidade com requisitos internacionais ESG.',
      en: 'We support organizations with climate targets, operational efficiency, and alignment with international ESG expectations.',
      zh: '我們協助企業設定減碳目標、提升營運能效並接軌國際 ESG 揭露要求。',
    },
  },

  // NOVEMBRO (11)
  {
    id: 'efem-11-06-ambiente-conflitos',
    month: 11,
    day: 6,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0138_6aebdd73.jpg',
    imageAlt: {
      pt: 'Telemetria aérea ambiental da BIOSFERA sobre corredor fluvial e áreas preservadas',
      en: 'BIOSFERA aerial environmental telemetry over river corridors and natural areas',
      zh: 'BIOSFERA 進行河川廊道與自然保護區空中環境遙測監控',
    },
    theme: {
      pt: 'Protecção Ambiental & Paz',
      en: 'Environmental Protection & Peace',
      zh: '生態復原與和平',
    },
    title: {
      pt: 'Dia Internacional para a Prevenção da Exploração do Ambiente em Conflitos',
      en: 'International Day for Preventing the Exploitation of the Environment in War',
      zh: '防止戰爭和武裝衝突破壞環境國際日',
    },
    newsHeadline: {
      pt: 'Recuperação de solos e governação ambiental como pilares de estabilidade e desenvolvimento',
      en: 'Land restoration and environmental governance as cornerstones of stability and growth',
      zh: '以土地復育與環境治理奠定社會穩定與發展基石',
    },
    summary: {
      pt: 'Instituído pela ONU a 6 de Novembro, sublinha que não existe paz nem prosperidade duradoura sem a preservação dos ecossistemas, solos e recursos hídricos.',
      en: 'Marked by the UN on November 6, affirming that lasting peace and prosperity depend on protecting ecosystems, soils, and water resources.',
      zh: '聯合國 11 月 6 日強調唯有守護生態系、土地與水資源，方能實現長遠的和平與繁榮。',
    },
    body: {
      pt: [
        'A reabilitação de áreas degradadas e a gestão transparente dos recursos naturais criam condições sólidas para o crescimento económico inclusivo e a segurança alimentar.',
        'Estudos técnicos independentes asseguram que o aproveitamento de recursos respeite as comunidades locais e o património natural.',
      ],
      en: [
        'Rehabilitating degraded land and governing natural resources transparently build solid foundations for inclusive growth and food security.',
        'Independent technical assessments ensure resource development respects local communities and natural heritage.',
      ],
      zh: [
        '復育退化土地與透明化自然資源治理，能為包容性經濟成長與糧食安全奠定穩固根基。',
        '獨立且嚴謹的技術評估可確保資源開發兼顧在地社區權益與自然遺產保護。',
      ],
    },
    biosferaAction: {
      pt: 'Prestamos consultoria ambiental independente com rigor científico e participação pública estruturada.',
      en: 'We deliver independent environmental consultancy grounded in scientific rigor and structured stakeholder engagement.',
      zh: '我們以科學嚴謹與結構化公眾參與，提供獨立公正的環境顧問服務。',
    },
  },
  {
    id: 'efem-11-21-pesca-sustentavel',
    month: 11,
    day: 21,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL1064_417d747f.jpg',
    imageAlt: {
      pt: 'Ensaio analítico e preparação de amostra hídrica em campo pela BIOSFERA',
      en: 'Field water sample preparation and analytical control by BIOSFERA specialists',
      zh: 'BIOSFERA 現場水質樣本前處理與分析檢驗作業',
    },
    theme: {
      pt: 'Economia Azul & Recursos Marinhos',
      en: 'Blue Economy & Marine Resources',
      zh: '永續漁業與海洋資源',
    },
    title: {
      pt: 'Dia Mundial da Pesca Sustentável',
      en: 'World Fisheries Day',
      zh: '世界漁業日',
    },
    newsHeadline: {
      pt: 'Preservação de ecossistemas marinhos e controlo de efluentes costeiros na cadeia pesqueira',
      en: 'Preserving marine ecosystems and coastal effluent controls across the fisheries value chain',
      zh: '守護海洋棲地並強化漁業加工鏈海岸放流水管控',
    },
    summary: {
      pt: 'Celebrado a 21 de Novembro, destaca a necessidade de proteger ecossistemas marinhos, gerir resíduos de unidades pesqueiras e garantir stocks sustentáveis.',
      en: 'Observed on November 21, underscoring marine habitat protection, responsible waste management in seafood plants, and sustainable fish stocks.',
      zh: '11 月 21 日強調海洋生態系保育、水產加工廠廢棄物管理及漁業資源永續利用。',
    },
    body: {
      pt: [
        'As comunidades costeiras e a indústria transformadora de pescado dependem directamente da saúde das águas costeiras e da ausência de contaminação por efluentes não tratados.',
        'Auditorias ambientais e controlo de descargas em unidades pesqueiras preservam tanto a biodiversidade marinha como a competitividade exportadora.',
      ],
      en: [
        'Coastal communities and fish-processing industries rely directly on clean coastal waters free of untreated effluent contamination.',
        'Environmental audits and discharge monitoring at processing facilities safeguard both marine biodiversity and export competitiveness.',
      ],
      zh: [
        '沿海社區與水產加工產業高度仰賴潔淨且無未經處理廢水污染的海岸水域。',
        '針對水產加工廠落實環境稽核與放流監測，可同時保護海洋生物多樣性並維持外銷競爭力。',
      ],
    },
    biosferaAction: {
      pt: 'Acompanhamos unidades agro-alimentares e pesqueiras na gestão de efluentes, resíduos orgânicos e licenciamento ambiental.',
      en: 'We support agri-food and fisheries facilities with effluent controls, organic waste management, and environmental permitting.',
      zh: '我們協助農漁食品加工廠落實廢水管控、有機廢棄物處理與環境許可申辦。',
    },
  },

  // DEZEMBRO (12)
  {
    id: 'efem-12-05-dia-mundial-solo',
    month: 12,
    day: 5,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/_MGL0315_6cc72898.jpg',
    imageAlt: {
      pt: 'Técnicos ambientais da BIOSFERA em recolha directa de amostras de solo em Angola',
      en: 'BIOSFERA environmental technicians performing direct soil sampling in Angola',
      zh: 'BIOSFERA 環境技術團隊於安哥拉現場執行土壤採樣分析',
    },
    theme: {
      pt: 'Solos & Qualidade Geotécnica',
      en: 'Soils & Land Quality',
      zh: '土壤健康與保育',
    },
    title: {
      pt: 'Dia Mundial do Solo',
      en: 'World Soil Day',
      zh: '世界土壤日',
    },
    newsHeadline: {
      pt: 'Amostragem de solos e prevenção da contaminação ganham destaque a 5 de Dezembro',
      en: 'Soil sampling and contamination prevention take center stage on December 5',
      zh: '12 月 5 日聚焦土壤採樣分析與工業污染預防',
    },
    summary: {
      pt: 'Proclamado pela ONU e pela FAO a 5 de Dezembro, alerta para a protecção dos solos férteis contra contaminação por hidrocarbonetos, metais pesados e erosão.',
      en: 'Proclaimed by the UN and FAO for December 5, spotlighting soil protection against hydrocarbon contamination, heavy metals, and erosion.',
      zh: '聯合國與糧農組織訂定 12 月 5 日為世界土壤日，提醒防範碳氫化合物、重金屬污染與土壤侵蝕。',
    },
    body: {
      pt: [
        'Mais de 95% da produção alimentar mundial depende de solos saudáveis, que também desempenham papel essencial na filtragem da água e no armazenamento de carbono.',
        'Em parques industriais, oficinas, postos de combustível e zonas de obra, a impermeabilização de áreas críticas e análises laboratoriais periódicas do solo previnem passivos ambientais onerosos.',
      ],
      en: [
        'Over 95% of global food production depends on healthy soils, which also filter water and store vast carbon reserves.',
        'Across industrial yards, workshops, fuel depots, and work sites, impermeable surfaces and periodic lab soil testing prevent costly environmental liabilities.',
      ],
      zh: [
        '全球逾 95% 的糧食生產仰賴健康土壤，其亦具涵養水源與固碳功能。',
        '在工業園區、維修場、儲油設施與施工場地，落實地面防滲與定期土壤實驗室檢測，可有效防範高昂的污染整治責任。',
      ],
    },
    biosferaAction: {
      pt: 'A BIOSFERA executa colheita de amostras de solo com selagem de custódia, análises in situ e estudos de passivos ambientais.',
      en: 'BIOSFERA conducts chain-of-custody soil sampling, in situ probe diagnostics, and environmental liability assessments.',
      zh: 'BIOSFERA 提供具完整監管鏈之土壤採樣、現場快篩分析與場址環境污染評估。',
    },
  },
  {
    id: 'efem-12-11-montanhas',
    month: 12,
    day: 11,
    scope: 'internacional',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-04-27_at_13.48.33_bc1c7174.jpeg',
    imageAlt: {
      pt: 'Equipa da BIOSFERA em zona montanhosa durante levantamento ambiental e controlo de taludes',
      en: 'BIOSFERA technical team in mountainous terrain during an environmental survey',
      zh: 'BIOSFERA 團隊於山區地形執行環境基線調查與邊坡查核',
    },
    theme: {
      pt: 'Ecossistemas de Altitude & Nascentes',
      en: 'Highland Ecosystems & Headwaters',
      zh: '山地生態與水源頭',
    },
    title: {
      pt: 'Dia Internacional das Montanhas',
      en: 'International Mountain Day',
      zh: '國際山岳日',
    },
    newsHeadline: {
      pt: 'Conservação das zonas de altitude e bacias de captação no Planalto Central e Serra da Leba',
      en: 'Conserving highland watersheds across Angola’s Central Plateau and Serra da Leba',
      zh: '守護安哥拉中部高原與萊巴山脈高地集水區生態',
    },
    summary: {
      pt: 'Assinalado a 11 de Dezembro pela ONU, valoriza ecossistemas montanhosos como fontes estratégicas de água doce, biodiversidade endémica e equilíbrio climático.',
      en: 'Marked on December 11 by the UN, recognizing mountain ecosystems as strategic freshwater towers, biodiversity refuges, and climate stabilizers.',
      zh: '聯合國 12 月 11 日肯定山地生態系統在淡水發源、特有物種庇護與氣候調節上的戰略價值。',
    },
    body: {
      pt: [
        'As regiões montanhosas e planálticas de Angola — incluindo o Planalto Central, o Morro do Moco e a Serra da Leba — abrigam nascentes vitais que alimentam rios em todo o país.',
        'Obras rodoviárias, energéticas e mineiras em relevo acidentado exigem controlo rigoroso de taludes, drenagem pluvial e protecção das florestas de altitude.',
      ],
      en: [
        'Angola’s highland landscapes — including the Central Plateau, Mount Moco, and Serra da Leba — host headwaters feeding rivers nationwide.',
        'Road, energy, and mining works on steep terrain demand strict slope stabilization, stormwater drainage, and highland forest conservation.',
      ],
      zh: [
        '安哥拉中部高原、莫科山與萊巴山脈等高地孕育全國重要河川源頭。',
        '於山區地形推動道路、能源與礦業工程時，必須嚴格落實邊坡穩定、雨水排水與高山森林保護。',
      ],
    },
    biosferaAction: {
      pt: 'Combinamos levantamento topográfico SIG, monitorização de obra e estudos biofísicos em zonas sensíveis de relevo.',
      en: 'We combine GIS topographic mapping, site supervision, and biophysical studies across sensitive highland terrain.',
      zh: '我們結合 GIS 地形空間分析、施工監理與生物物理調查，協助高敏感山區專案合規推進。',
    },
  },
];

export interface RealTimeObservanceMatch {
  observance: EnvironmentalObservance;
  daysUntil: number;
  targetYear: number;
  isToday: boolean;
}

/**
 * Computes real-time relative day distance from `now` (local calendar day) to each observance.
 */
export function computeDaysUntilObservance(
  obs: EnvironmentalObservance,
  now: Date
): { daysUntil: number; targetYear: number; isToday: boolean } {
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let targetYear = now.getFullYear();
  let candidate = new Date(targetYear, obs.month - 1, obs.day);

  if (candidate.getTime() < todayStart.getTime()) {
    targetYear += 1;
    candidate = new Date(targetYear, obs.month - 1, obs.day);
  }

  const diffMs = candidate.getTime() - todayStart.getTime();
  const daysUntil = Math.round(diffMs / 86_400_000);
  return {
    daysUntil,
    targetYear,
    isToday: daysUntil === 0,
  };
}

export function getNextRealTimeObservance(now: Date): RealTimeObservanceMatch {
  const ranked = ENVIRONMENTAL_OBSERVANCES.map((observance) => ({
    observance,
    ...computeDaysUntilObservance(observance, now),
  })).sort((a, b) => a.daysUntil - b.daysUntil);

  return ranked[0];
}

export function formatObservanceDate(
  obs: EnvironmentalObservance,
  lang: SiteLanguage
): string {
  const dd = String(obs.day).padStart(2, '0');
  const monthFull = MONTH_LABELS[lang].full[obs.month - 1];
  if (lang === 'en') return `${monthFull} ${obs.day}`;
  if (lang === 'zh') return `${obs.month} 月 ${obs.day} 日`;
  return `${dd} de ${monthFull}`;
}
