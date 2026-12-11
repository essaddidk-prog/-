/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AudienceMode = 'tourist' | 'primary' | 'middle' | 'high';

export type Lang = 
  | 'ar' | 'fr' | 'en' | 'es' | 'tzm' | 'de' | 'it' | 'pt' | 'zh' | 'nl'
  | 'ru' | 'ja' | 'ko' | 'tr' | 'hi' | 'ur' | 'fa' | 'sw' | 'el' | 'pl'
  | 'sv' | 'da' | 'fi' | 'no' | 'cs' | 'hu' | 'ro' | 'bg' | 'uk' | 'vi'
  | 'th' | 'id' | 'ms' | 'fil' | 'bn' | 'pa' | 'ta' | 'te' | 'mr' | 'gu'
  | 'kn' | 'ml' | 'si' | 'he' | 'am' | 'so' | 'zu' | 'af' | 'sq' | 'hr';

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
  es: string;
  tzm: string;
  de: string;
  it: string;
  pt: string;
  zh: string;
  nl: string;
  [key: string]: string; // Fallback for all 50 languages
}

export interface HumanStory {
  name: LocalizedText;
  role: LocalizedText;
  story: LocalizedText;
  quote?: LocalizedText;
}

export interface PassportStamp {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName?: string;
}

export interface QuizQuestion {
  id: string;
  targetMode: AudienceMode | 'all';
  question: LocalizedText;
  options: LocalizedText[];
  correctAnswer: number;
  explanation: LocalizedText;
}

export interface ThreeDChallengeConfig {
  type: 'reconstruction' | 'artifact_hunt' | 'era_transform';
  title: LocalizedText;
  description: LocalizedText;
  instructions: LocalizedText;
  successMessage: LocalizedText;
}

export interface TouristServiceItem {
  type: 'hotel' | 'restaurant' | 'cafe' | 'rest';
  name: LocalizedText;
  description: LocalizedText;
  rating: number;
  priceRange: string;
  imageUrl: string;
}

export interface Monument {
  id: string;
  city: LocalizedText;
  era: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  historicalSummary: LocalizedText;
  humanStory: HumanStory;
  culturalTip: LocalizedText;
  worldCupCity: boolean;
  coordinates: { lat: number; lng: number };
  imageUrl: string;
  directions: LocalizedText;
  touristServices: TouristServiceItem[];
  passportStamp: PassportStamp;
  quizQuestions: QuizQuestion[];
  threeDChallenge: ThreeDChallengeConfig;
  badgeColor: string;
}

export const MONUMENTS_DATA: Monument[] = [
  {
    id: 'volubilis',
    city: {
      ar: 'مكناس / وليلي التاريخية',
      fr: 'Meknès / Volubilis Antique',
      en: 'Meknes / Ancient Volubilis',
      es: 'Mequinez / Volúbilis Antigua',
      tzm: 'ⴰⵎⴻⴽⵏⴰⵙ / ⵡⵓⵍⵉⵍⵉ',
      de: 'Meknès / Antikes Volubilis',
      it: 'Meknès / Volubilis Antica',
      pt: 'Meknès / Volubilis Antiga',
      zh: '梅克内斯 / 瓦卢比利斯古城',
      nl: 'Meknes / Oud Volubilis',
      ru: 'Мекнес / Волюбилис',
      ja: 'メクネス / ヴォルビリス',
      ko: '메크네스 / 볼루빌리스',
      tr: 'Meknes / Volubilis',
      hi: 'मेकनेसं / वोलुबिलिस'
    },
    era: {
      ar: 'الفترة الأمازيغية والرومانية (القرن 3 ق.م - القرن 3 م)',
      fr: 'Époque Amazighe et Romaine (IIIe s. av. J.-C. - IIIe s. ap. J.-C.)',
      en: 'Amazigh & Roman Era (3rd c. BCE - 3rd c. CE)',
      es: 'Época Amazige y Romana (siglo III a. C. - siglo III d. C.)',
      tzm: 'ⵜⴰⵙⵓⵜ ⵜⴰⵎⴰⵣⵉⵖⵜ ⴷ ⵜⴰⵕⵓⵎⴰⵏⵉⵜ',
      de: 'Amazigh- & Römerzeit (3. Jh. v. Chr. - 3. Jh. n. Chr.)',
      it: 'Epoca Amazighe e Romana (III sec. a.C. - III sec. d.C.)',
      pt: 'Era Amazique e Romana (século III a.C. - século III d.C.)',
      zh: '柏柏尔与罗马时期（公元前3世纪 - 公元3世纪）',
      nl: 'Amazigh- & Romeinse Tijd (3e eeuw v.Chr. - 3e eeuw n.Chr.)',
      ru: 'Амазигская и римская эпоха',
      ja: 'アマジグ・ローマ時代',
      ko: '아마지그 및 로마 시대',
      tr: 'Amazigh ve Roma Dönemi',
      hi: 'अमाजिघ और रोमन युग'
    },
    title: {
      ar: 'موقع وليلي الأثري (تراث عالمي لليونسكو)',
      fr: 'Site Archéologique de Volubilis (Patrimoine Mondial UNESCO)',
      en: 'Volubilis Archaeological Site (UNESCO World Heritage)',
      es: 'Sitio Arqueológico de Volúbilis (Patrimonio UNESCO)',
      tzm: 'ⴰⵙⵓⵔⴰⵔ ⴰⵎⵣⵔⴰⵢ ⵏ ⵡⵓⵍⵉⵍⵉ',
      de: 'Archäologische Stätte von Volubilis (UNESCO-Weltkulturerbe)',
      it: 'Sito Archeologico di Volubilis (Patrimonio UNESCO)',
      pt: 'Sítio Arqueológico de Volubilis (Patrimônio UNESCO)',
      zh: '瓦卢比利斯考古遗址（联合国教科文组织世界遗产）',
      nl: 'Archeologische Vindplaats Volubilis (UNESCO Werelderfgoed)',
      ru: 'Археологический памятник Волюбилис (ЮНЕСКО)',
      ja: 'ヴォルビリス遺跡（ユネスコ世界遺産）',
      ko: '볼루빌리스 고고학 유적지 (유네스코 세계문화유산)',
      tr: 'Volubilis Arkeolojik Sit Alanı (UNESCO)',
      hi: 'वोलुबिलिस पुरातात्विक स्थल (यूनेस्को)'
    },
    shortDescription: {
      ar: 'عاصمة مملكة موريطونيا القديمة المتميزة بفسيفساء خالدة وأقواس نصر شاهقة تمثل تلاقح الحضارات.',
      fr: 'Capitale de l’antique Maurétanie avec des mosaïques exceptionnelles et des vestiges romains.',
      en: 'Capital of ancient Mauretania featuring stunning mosaics, triumphal arches, and Mediterranean heritage.',
      es: 'Capital de la antigua Mauritania con mosaicos excepcionales.',
      tzm: 'ⵜⴰⵎⴰⵏⴰⵖⵜ ⵏ ⵜⵎⵓⵔⵜ ⵏ ⵎⵓⵕⵉⵟⵓⵏⵢⴰ',
      de: 'Hauptstadt des antiken Mauretanien mit Mosaiken.',
      it: 'Capitale dell’antica Mauretania con mosaici.',
      pt: 'Capital da antiga Mauritânia com mosaicos.',
      zh: '古代毛里塔尼亚首都，拥有精美的马赛克壁画与凯旋门。',
      nl: 'Hoofdstad van het antieke Mauritanië met mozaïeken.',
      ru: 'Столица древней Мавритании с мозаиками.',
      ja: '古代モーリタニアの首都、モザイク画が残る。',
      ko: '고대 마우레타니아의 수도이자 모자이크 유적.',
      tr: 'Antik Mauretanya’nın başkenti.',
      hi: 'प्राचीन मॉरिटानिया की राजधानी।'
    },
    historicalSummary: {
      ar: 'تأسست وليلي في القرن الثالث قبل الميلاد لتكون عاصمة لمملكة موريطونيا الأمازيغية، وشكلت ملتقى تجارياً وثقافياً استراتيجياً مع الإمبراطورية الرومانية والفينيقية. اشتهرت بإنتاج زيت الزيتون الفاخر، الحبوب، والرخام الملون.',
      fr: 'Fondée au IIIe siècle av. J.-C., Volubilis fut la capitale du royaume mauritanien avant d’être intégrée à l’Empire romain. Célèbre pour son huile d’olive et son blé.',
      en: 'Founded in the 3rd century BCE, Volubilis served as the capital of the ancient Amazigh Kingdom of Mauretania before flourishing under Roman integration.',
      es: 'Fundada en el siglo III a. C., Volúbilis fue la capital del reino de Mauritania.',
      tzm: 'ⵜⵓⵚⴽⴰ ⵡⵓⵍⵉⵍⵉ ⴳ ⵜⵙⵓⵜ ⵜⵉⵙⵙ ⴽⵕⴰⴹⵜ.',
      de: 'Im 3. Jahrhundert v. Chr. gegründet, war Volubilis die Hauptstadt des mauretanischen Königreichs.',
      it: 'Fondata nel III secolo a.C., Volubilis fu capitale del regno mauritano.',
      pt: 'Fundada no século III a.C., Volubilis foi a capital do reino da Mauritânia.',
      zh: '瓦卢比利斯始建于公元前3世纪，曾是古代毛里塔尼亚王国的首都，以橄榄油、谷物贸易及精致马赛克闻名。',
      nl: 'Volubilis, gesticht in de 3e eeuw v.Chr., was de hoofdstad van het antieke Mauritanië.',
      ru: 'Основанный в III веке до н.э., Волюбилис был столицей мавританского царства.',
      ja: '紀元前3世紀に設立されたヴォルビリスは、マウレタニア王国の首都でした。',
      ko: '기원전 3세기에 설립된 볼루빌리스는 마우레타니아 왕국의 수도였습니다.',
      tr: 'MÖ 3. yüzyılda kurulan Volubilis, Mauretania krallığının başkentiydi.',
      hi: 'तीसरी शताब्दी ईसा पूर्व में स्थापित, वोलुबिलिस मॉरिटानिया की राजधानी थी।'
    },
    humanStory: {
      name: {
        ar: 'سعيد الحافظ (باحث في الآثار والتراث الأمازيغي)',
        fr: 'Said El-Hafez (Archéologue et gardien)',
        en: 'Said El-Hafez (Archaeologist & Guardian)',
        es: 'Said El-Hafez (Investigador)',
        tzm: 'ⵙⴰⵄⵉⴷ ⵏ ⵓⵍⵉⵍⵉ',
        de: 'Said El-Hafez',
        it: 'Said El-Hafez',
        pt: 'Said El-Hafez',
        zh: '赛义德·哈费兹（考古学家与守护者）',
        nl: 'Said El-Hafez',
        ru: 'Саид Эль-Хафез',
        ja: 'サード・エル・ハフェズ',
        ko: '사이드 엘하페즈',
        tr: 'Said El-Hafez',
        hi: 'सैयद अल-हाफ़िज़'
      },
      role: {
        ar: 'حارس الذاكرة التاريخية بوليلي',
        fr: 'Conservateur de la mémoire antique',
        en: 'Guardian of Ancient Memory',
        es: 'Conservador de la memoria antigua',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ ⵏ ⵓⵙⴽⴰⵙⵙ',
        de: 'Bewahrer des antiken Gedächtnisses',
        it: 'Conservatore della memoria antica',
        pt: 'Conservador da memória antiga',
        zh: '古代记忆守护者',
        nl: 'Bewaker van het antieke geheugen',
        ru: 'Хранитель древней памяти',
        ja: '古代の記憶の守り手',
        ko: '고대 기억의 수호자',
        tr: 'Antik Hafızanın Koruyucusu',
        hi: 'प्राचीन स्मृति के संरक्षक'
      },
      story: {
        ar: 'أمضى سعيد عقوداً مستكشفاً أسرار الأعمدة الرخامية وحجارة وليلي، شارحاً للزوار كيف تلاقحت الثقافة الأمازيغية المحلية مع الفن المتوسطي.',
        fr: 'Said consacre sa vie à préserver les secrets des colonnes de marbre de Volubilis.',
        en: 'Said has spent decades protecting the marble columns and artifacts of Volubilis.',
        es: 'Said ha dedicado su vida a proteger las columnas.',
        tzm: 'ⵢⴻⵙⵙⵓⴼⵖⴷ ⵙⴰⵄⵉⴷ ⵜⵉⴳⵎⵉⴹⵉⵏ.',
        de: 'Said widmet sein Leben dem Schutz der Marmorsäulen.',
        it: 'Said ha dedicato decenni a proteggere le colonne.',
        pt: 'Said dedicou décadas a proteger as colunas.',
        zh: '赛义德数十年如一日地守护着瓦卢比利斯的罗马大理石柱。',
        nl: 'Said heeft decennia gewijd aan het beschermen van de marmeren zuilen.',
        ru: 'Саид посвятил десятилетия защите мраморных колонн Волюбилиса.',
        ja: 'サードは大理石の柱を守ることに何十年も費やしました。',
        ko: '사이드는 대리석 기둥을 보호하는 데 수십 년을 보냈습니다.',
        tr: 'Said mermer sütunları korumaya onlarca yıl harcadı.',
        hi: 'सैयद ने वोलुबिलिस के संगमरमर के स्तंभों की रक्षा करने में दशकों बिताए हैं।'
      },
      quote: {
        ar: '"هذه الأحجار لا تشهد على روما وحدها، بل على عبقرية أجدادنا الأمازيغ."',
        fr: '« Ces pierres ne témoignent pas seulement de Rome, mais du génie de nos ancêtres. »',
        en: '"These stones bear witness not just to Rome, but to the genius of our Amazigh ancestors."',
        es: '« Estas piedras testifican el genio de nuestros antepasados. »',
        tzm: '« ⵜⵉⵥⵕⴰ ⴰⴷ ⵓⵔ ⴷ ⵉⵎⵙⵙⵓⴳⵓⵔⵏ ⵖⴰⴼ ⵕⵓⵎⴰ. »',
        de: '„Diese Steine zeugen vom Genie unserer Vorfahren.“',
        it: '« Queste pietre testimoniano il genio dei nostri antenati. »',
        pt: '« Estas pedras testemunham o gênio dos nossos ancestrais. »',
        zh: '“这些石头不仅见证了罗马，更见证了我们先祖的伟大智慧。”',
        nl: '„Deze stenen getuigen van het genie van onze voorouders.“',
        ru: '«Эти камни свидетельствуют о гениальности наших предков».',
        ja: '「これらの石は先祖の天才を証言しています。」',
        ko: '이 돌들은 우리 조상의 천재성을 증언합니다.',
        tr: '«Bu taşlar atalarımızın dehasına tanıklık ediyor.»',
        hi: '«ये पत्थर हमारे पूर्वजों की प्रतिभा की गवाही देते हैं.»'
      }
    },
    culturalTip: {
      ar: 'احرص على زيارة الموقع في الصباح الباكر للاستمتاع بجمال الفسيفساء تحت الضوء الطبيعي.',
      fr: 'Visitez le site tôt le matin pour admirer les mosaïques.',
      en: 'Visit early in the morning to appreciate the mosaics under soft sunlight.',
      es: 'Visite temprano por la mañana para contemplar los mosaicos.',
      tzm: 'ⵕⵥⵎ ⴰⵙⵔⴰⴳ ⴳ ⵜⴼⴰⵡⵜ.',
      de: 'Besuchen Sie die Stätte früh morgens.',
      it: 'Visitate il sito la mattina presto.',
      pt: 'Visite cedo pela manhã.',
      zh: '建议清晨参观遗址，在晨光下欣赏马赛克。',
      nl: 'Bezoek de site ’s ochtends vroeg.',
      ru: 'Посещайте сайт рано утром.',
      ja: '朝早く訪問してください。',
      ko: '이른 아침에 방문하세요.',
      tr: 'Sabah erken saatlerde ziyaret edin.',
      hi: 'सुबह-सुबह जाएँ।'
    },
    worldCupCity: false,
    coordinates: { lat: 34.0727, lng: -5.5547 },
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'يبعد الموقع نحو 27 كم عن مدينة مكناس و30 كم عن فاس. يمكن الوصول إليه عبر سيارة أجرة كبيرة أو جولة سياحية.',
      fr: 'Situé à 27 km de Meknès et 30 km de Fès. Accessible en grand taxi.',
      en: 'Located 27 km from Meknes and 30 km from Fez. Easily reachable by grand taxi.',
      es: 'Situado a 27 km de Mequinez y 30 km de Fes.',
      tzm: 'ⵢⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⵙⴳ ⴰⵎⴻⴽⵏⴰⵙ.',
      de: 'Ca. 27 km von Meknès und 30 km von Fes entfernt.',
      it: 'Situato a 27 km da Meknès e 30 km da Fes.',
      pt: 'Localizado a 27 km de Meknès e 30 km de Fes.',
      zh: '距离梅克内斯约27公里，距离非斯30公里。可乘大出租车前往。',
      nl: 'Gelegen op 27 km van Meknes en 30 km van Fes.',
      ru: 'Расположен в 27 км от Мекнеса и 30 км от Феса.',
      ja: 'メクネスから27km、フェスから30km。',
      ko: '메크네스에서 27km, 페스에서 30km 거리.',
      tr: 'Meknes’e 27 km mesafede.',
      hi: 'मेकनेसं से 27 किमी दूर।'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'رياض وليلي التقليدي',
          fr: 'Riad Volubilis Inn',
          en: 'Riad Volubilis Inn',
          es: 'Riad Volubilis',
          tzm: 'ⵔⵢⴰⴹ',
          de: 'Riad Volubilis',
          it: 'Riad Volubilis',
          pt: 'Riad Volubilis',
          zh: '瓦卢比利斯传统庭院酒店',
          nl: 'Riad Volubilis'
        },
        description: {
          ar: 'إقامة تقليدية ضيافة أصيلة قرب الموقع الأثري.',
          fr: 'Hébergement traditionnel proche du site.',
          en: 'Authentic traditional stay near the archaeological site.',
          es: 'Alojamiento tradicional.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Traditionelle Unterkunft.',
          it: 'Soggiorno tradizionale.',
          pt: 'Hospedagem tradicional.',
          zh: '靠近考古遗址的正宗传统住宿。',
          nl: 'Traditioneel verblijf.'
        },
        rating: 4.7,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مُطعم مولاي إدريس الزرهوني',
          fr: 'Restaurant Zerhoun View',
          en: 'Zerhoun View Restaurant',
          es: 'Restaurante Zerhoun',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Restaurant Zerhoun',
          it: 'Ristorante Zerhoun',
          pt: 'Restaurante Zerhoun',
          zh: '泽尔洪景观餐厅',
          nl: 'Restaurant Zerhoun'
        },
        description: {
          ar: 'يقدم أطباق الطاجين المغربي الأصيل والكسكس.',
          fr: 'Cuisine marocaine traditionnelle et tajines.',
          en: 'Serves authentic Moroccan tajines and couscous with scenic views.',
          es: 'Cocina marroquí.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Marokkanische Tajines.',
          it: 'Cucina marocchina.',
          pt: 'Culinária marroquina.',
          zh: '供应正宗摩洛哥塔吉锅与库斯库斯。',
          nl: 'Marokkaanse tajines.'
        },
        rating: 4.6,
        priceRange: '$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'VOL-01',
      title: {
        ar: 'ختم وليلي التاريخي',
        fr: 'Cachet de Volubilis',
        en: 'Volubilis Heritage Stamp',
        es: 'Sello de Volúbilis',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵡⵓⵍⵉⵍⵉ',
        de: 'Volubilis-Stempel',
        it: 'Timbro di Volubilis',
        pt: 'Selo de Volubilis',
        zh: '瓦卢比利斯印章',
        nl: 'Volubilis Erfgoedzegel'
      },
      description: {
        ar: 'شهد على عراقة الجذور التاريخية وتلاقح الحضارات بالمغرب.',
        fr: 'Témoin des racines antiques et du carrefour des civilisations.',
        en: 'Witness to Morocco’s ancient roots and civilizational crossroads.',
        es: 'Testigo de las raíces antiguas.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵉⵥⵓⵕⴰⵏ.',
        de: 'Zeuge der antiken Wurzeln.',
        it: 'Testimone delle radici antiche.',
        pt: 'Testemunha das raízes antigas.',
        zh: '见证摩洛哥古老根基的历史印记。',
        nl: 'Getuige van Marokko’s antieke wortels.'
      }
    },
    quizQuestions: [
      {
        id: 'vol-q1',
        targetMode: 'all',
        question: {
          ar: 'ما هي وليلي قديماً في التاريخ المغربي المتوسطي؟',
          fr: 'Qu’était Volubilis dans l’Antiquité ?',
          en: 'What was Volubilis in ancient times?',
          es: '¿Qué fue Volúbilis en la antigüedad?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⵡⵓⵍⵉⵍⵉ?',
          de: 'Was war Volubilis in der Antike?',
          it: 'Cos’era Volubilis nell’antichità?',
          pt: 'O que foi Volubilis na antiguidade?',
          zh: '古代的瓦卢比利斯是什么？',
          nl: 'Wat was Volubilis in de oudheid?'
        },
        options: [
          {
            ar: 'عاصمة مملكة موريطونيا القديمة ومركز تجاري مزدهر',
            fr: 'Capitale de l’antique Maurétanie',
            en: 'Capital of ancient Mauretania and a thriving commercial hub',
            es: 'Capital de la antigua Mauritania',
            tzm: 'ⵜⴰⵎⴰⵏⴰⵖⵜ ⵏ ⵎⵓⵕⵉⵟⵓⵏⵢⴰ',
            de: 'Hauptstadt des antiken Mauretanien',
            it: 'Capitale dell’antica Mauretania',
            pt: 'Capital da antiga Mauritânia',
            zh: '古代毛里塔尼亚首都及繁荣贸易枢纽',
            nl: 'Hoofdstad van het antieke Mauritanië'
          },
          {
            ar: 'ميناء صيد صغير',
            fr: 'Un petit port de pêche',
            en: 'A small fishing port',
            es: 'Un pequeño puerto',
            tzm: 'ⴰⵙⵙⵉⵙⵉ',
            de: 'Ein kleiner Hafen',
            it: 'Un piccolo porto',
            pt: 'Um pequeno porto',
            zh: '一个小渔港',
            nl: 'Een kleine haven'
          },
          {
            ar: 'معسكر عسكري فقط',
            fr: 'Un camp militaire',
            en: 'A military camp',
            es: 'Un campamento militar',
            tzm: 'ⴰⵙⵓⵔⴰⵔ',
            de: 'Ein Militärlager',
            it: 'Un accampamento',
            pt: 'Um acampamento',
            zh: '一个军事营地',
            nl: 'Een militair kamp'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'كانت وليلي عاصمة هامة لمملكة موريطونيا ومركزاً تجارياً ربط إفريقيا بروما.',
          fr: 'Volubilis était la capitale majeure du royaume mauritanien.',
          en: 'Volubilis was the capital of the Amazigh Kingdom of Mauretania.',
          es: 'Volúbilis fue la capital del reino mauritano.',
          tzm: 'ⵜⴽⴽⴰⵏⵜⵜ ⴷ ⵜⴰⵎⴰⵏⴰⵖⵜ.',
          de: 'Volubilis war die Hauptstadt des mauretanischen Königreichs.',
          it: 'Volubilis fu la capitale del regno mauritano.',
          pt: 'Volubilis foi a capital do reino mauritano.',
          zh: '瓦卢比利斯是毛里塔尼亚王国的首都。',
          nl: 'Volubilis was de hoofdstad van het Mauritaanse koninkrijk.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'إعادة تركيب قوس النصر بوليلي',
        fr: 'Reconstruction de l’Arc de Triomphe',
        en: 'Reconstruct Volubilis Triumphal Arch',
        es: 'Reconstrucción del Arco de Triunfo',
        tzm: 'ⴰⵙⵙⵖⵉ ⵏ ⵡⵓⵍⵉⵍⵉ',
        de: 'Rekonstruktion des Triumphbogens',
        it: 'Ricostruzione dell’Arco di Trionfo',
        pt: 'Reconstrução do Arco do Triunfo',
        zh: '重建瓦卢比利斯凯旋门',
        nl: 'Reconstructie van de Triomfboog'
      },
      description: {
        ar: 'قم بترتيب القطع المعمارية لإعادة بناء صرح وليلي الخالد في مشهد ثلاثي الأبعاد.',
        fr: 'Assemblez les blocs architecturaux antiques.',
        en: 'Assemble ancient architectural blocks to restore the historic landmark in 3D.',
        es: 'Ensambla los bloques arquitectónicos antiguos.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Setzen Sie die antiken Bausteine zusammen.',
        it: 'Assembla i blocchi architettonici antichi.',
        pt: 'Monte os blocos arquitetônicos antigos.',
        zh: '在三维场景中组装古代建筑构件。',
        nl: 'Monteer antieke bouwstenen.'
      },
      instructions: {
        ar: 'اختر القطع الصحيحة بالترتيب المناسب لإكمال هيكل القوس.',
        fr: 'Sélectionnez les bons éléments dans l’ordre.',
        en: 'Select correct components in order to complete the historic arch.',
        es: 'Selecciona los componentes correctos.',
        tzm: 'ⵙⵜⴰⵢ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Wählen Sie die richtigen Bauteile.',
        it: 'Seleziona i componenti corretti.',
        pt: 'Selecione os componentes corretos.',
        zh: '按正确顺序选择构件。',
        nl: 'Selecteer de juiste componenten.'
      },
      successMessage: {
        ar: 'أحسنت! لقد أعدت بناء جزء عظيم من تاريخ وليلي بحرية عالية.',
        fr: 'Magnifique ! Vous avez restauré ce joyau antique.',
        en: 'Splendid! You have restored this ancient marvel with precision.',
        es: '¡Espléndido! Has restaurado esta joya antigua.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Großartig! Sie haben dieses antike Wunder restauriert.',
        it: 'Splendido! Hai restaurato questo antico gioiello.',
        pt: 'Esplêndido! Você restaurou esta joia.',
        zh: '太棒了！你完美复原了这座古老奇迹。',
        nl: 'Prachtig! Je hebt dit antieke juweel hersteld.'
      }
    },
    badgeColor: 'amber'
  },
  {
    id: 'qarawiyyin',
    city: {
      ar: 'فاس العتيقة (العاصمة العلمية)',
      fr: 'Fès el-Bali (Capitale Spirituelle)',
      en: 'Old Fez / Fes el-Bali (Spiritual Capital)',
      es: 'Fes el-Bali (Capital Espiritual)',
      tzm: 'ⴼⴰⵙ ⵜⴰⵇⴱⵓⵔⵜ',
      de: 'Altes Fès / Fes el-Bali',
      it: 'Fès el-Bali (Capitale Spirituale)',
      pt: 'Fes el-Bali (Capital Espiritual)',
      zh: '非斯老城 / 费斯（精神之都）',
      nl: 'Oud Fès / Fes el-Bali'
    },
    era: {
      ar: 'العصر الإدريسي (تأسست سنة 859 ميلادية)',
      fr: 'Époque Idrisside (Fondée en 859)',
      en: 'Idrisid Era (Founded 859 CE)',
      es: 'Época Idrísida (859 d. C.)',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⴷⵔⵉⵙⵉⵢⵏ',
      de: 'Idrisiden-Ära (859 n. Chr.)',
      it: 'Epoca Idriside (859 d.C.)',
      pt: 'Era Idríssida (859 d.C.)',
      zh: '伊德里斯王朝（公元859年）',
      nl: 'Idrisidische Tijdperk (859 n.Chr.)'
    },
    title: {
      ar: 'جامع وجامعة القرويين (أقدم جامعة في العالم)',
      fr: 'Mosquée et Université Al-Qarawiyyin',
      en: 'Al-Qarawiyyin Mosque & University (World’s Oldest)',
      es: 'Mezquita y Universidad de Al-Qarawiyyin',
      tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⴷ ⵜⵙⴷⴰⵡⵉⵜ ⵏ ⵍܩⴰⵕⴰⵡⵉⵢⵢⵉⵏ',
      de: 'Al-Qarawiyyin-Moschee & Universität',
      it: 'Moschea e Università Al-Qarawiyyin',
      pt: 'Mesquita e Universidade Al-Qarawiyyin',
      zh: '卡拉维因清真寺与大学（世界最古老大学）',
      nl: 'Al-Qarawiyyin Moskee & Universiteit'
    },
    shortDescription: {
      ar: 'أقدم جامعة مستمرة في العالم، أنشأتها السيدة العالِمة فاطمة الفهرية لتكون منارة للعلم والفلسفة.',
      fr: 'La plus ancienne université au monde en activité, fondée par Fatima al-Fihri.',
      en: 'The world’s oldest continuously operating university, founded by visionary scholar Fatima al-Fihri.',
      es: 'La universidad más antigua del mundo en funcionamiento, fundada por Fatima al-Fihri.',
      tzm: 'ⵜⴰⵙⴷⴰⵡⵉⵜ ⵜⴰⵣⴰⵢⴽⵓⵜ ⴰⴽⴽⴰⵏ.',
      de: 'Die älteste durchgehend betriebene Universität der Welt.',
      it: 'La più antica università ininterrottamente attiva al mondo.',
      pt: 'A universidade mais antiga do mundo em funcionamento contínuo.',
      zh: '世界上仍在运营的最古老大学，由学者法蒂玛·菲赫里创立。',
      nl: '’s Werelds oudste continu werkende universiteit.'
    },
    historicalSummary: {
      ar: 'أسست فاطمة الفهرية جامع وجامعة القرويين سنة 859 م بفاس. جذبت كبار الفلاسفة والعلماء مثل ابن خلدون وابن رشد.',
      fr: 'Fondée en 859 par Fatima al-Fihri, Al-Qarawiyyin devint un phare intellectuel.',
      en: 'Founded in 859 by Fatima al-Fihri, Al-Qarawiyyin evolved into a premier scientific hub.',
      es: 'Fundada en 859 por Fatima al-Fihri, Al-Qarawiyyin se convirtió en un faro intelectual.',
      tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⵍܩⴰⵕⴰⵡⵉⵢⵢⵉⵏ ⴳ 859.',
      de: 'Im Jahr 859 von Fatima al-Fihri gegründet, wurde Al-Qarawiyyin zu einem geistigen Leuchtturm.',
      it: 'Fondata nel 859 da Fatima al-Fihri, Al-Qarawiyyin divenne un faro intellettuale.',
      pt: 'Fundada em 859 por Fatima al-Fihri, Al-Qarawiyyin tornou-se um farol intelectual.',
      zh: '由法蒂玛·菲赫里于859年创立，卡拉维因迅速成为吸引学者的顶级学术中心。',
      nl: 'Gesticht in 859 door Fatima al-Fihri, groeide Al-Qarawiyyin uit tot een intellectuele baken.'
    },
    humanStory: {
      name: {
        ar: 'فاطمة الفهرية (مؤسسة المعلمة)',
        fr: 'Fatima al-Fihri (Fondatrice)',
        en: 'Fatima al-Fihri (Visionary Founder)',
        es: 'Fatima al-Fihri (Fundadora)',
        tzm: 'ⴼⴰⵟⵉⵎⴰ ⵍⴼⵀⵔⵉⵢⴰ',
        de: 'Fatima al-Fihri',
        it: 'Fatima al-Fihri',
        pt: 'Fatima al-Fihri',
        zh: '法蒂玛·菲赫里（创始人）',
        nl: 'Fatima al-Fihri'
      },
      role: {
        ar: 'مفكرة ومحسنة رائدة في تاريخ التعليم',
        fr: 'Érudite et mécène fondatrice',
        en: 'Scholar & Pioneer Patron',
        es: 'Erudita y benefactora',
        tzm: 'ⵜⴰⵎⵙⵙⵉⴼⵙⴰⵢⵜ',
        de: 'Gelehrte und Pionierin',
        it: 'Studiosa e benefattrice',
        pt: 'Erudita e benemérita',
        zh: '学者与先驱赞助人',
        nl: 'Geleerde en weldoenster'
      },
      story: {
        ar: 'كرست فاطمة إرثها العائلي بالكامل لبناء جامع ومؤسسة تعليمية تفتح أبواب العلم لكل طالب.',
        fr: 'Fatima a consacré son héritage pour édifier un sanctuaire et un centre du savoir.',
        en: 'Fatima dedicated her entire family inheritance to build a sanctuary and seat of learning open to all.',
        es: 'Fatima dedicó su herencia para edificar un santuario.',
        tzm: 'ⵜⵓⵛⴽⴰⴷ ⴼⴰⵟⵉⵎⴰ ⵜⴰⵢⵔⵉ.',
        de: 'Fatima widmete ihr Erbe dem Bau einer Bildungsstätte.',
        it: 'Fatima dedicò l’eredità per edificare un santuario.',
        pt: 'Fatima dedicou a herança para construir um santuário.',
        zh: '法蒂玛将全部家族遗产倾注于建立这座面向所有求知者的学府。',
        nl: 'Fatima wijdde haar erfenis aan de bouw.'
      },
      quote: {
        ar: '"العلم نور يُضيء عقول الأمم ويقود خطاها نحو العدل والبناء."',
        fr: '« Le savoir éclaire les esprits des nations. »',
        en: '"Knowledge illuminates the minds of nations and guides their steps toward justice."',
        es: '« El saber ilumina las mentes de las naciones. »',
        tzm: '« ⵜⴰⵙⵙⵏⴰ ⵜⴳⴰ ⵉⴼⴰⵡ. »',
        de: '„Wissen erleuchtet die Köpfe der Nationen.“',
        it: '« La conoscenza illumina le menti. »',
        pt: '« O conhecimento ilumina as mentes. »',
        zh: '“知识照亮各国人民的心智，引领他们走向公正。”',
        nl: '„Kennis verlicht de geesten van naties.“'
      }
    },
    culturalTip: {
      ar: 'فاس العتيقة متاهة ساحرة؛ استمتع بالسير فيها برفقة مرشد معتمد وراقب صناع الجلد.',
      fr: 'Fès el-Bali est un labyrinthe piétonnier magique. Explorez-la avec un guide.',
      en: 'Old Fez is a magical pedestrian labyrinth. Explore with a licensed guide and admire tanneries.',
      es: 'Fes el-Bali es un laberinto mágico.',
      tzm: 'ⴼⴰⵙ ⵜⴰⵇⴱⵓⵔⵜ ⵜⴳⴰ ⴰⵣⴰⵖⴰⵔ.',
      de: 'Fes el-Bali ist ein magisches Fußgängerlabyrinth.',
      it: 'Fès el-Bali è un labirinto magico.',
      pt: 'Fes el-Bali é um labirinto mágico.',
      zh: '非斯老城是一个迷人的步行迷宫，建议在导游陪同下探索。',
      nl: 'Oud Fès is een magisch voetgangerslabyrint.'
    },
    worldCupCity: true,
    coordinates: { lat: 34.0633, lng: -4.9733 },
    imageUrl: 'https://images.unsplash.com/photo-1578592277440-e69a944296eb?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'توجد القرويين في قلب فاس البالي. يمكن الوصول إليها مشياً على الأقدام من باب بوجلود التاريخي.',
      fr: 'Située au cœur de Fès el-Bali. Accessible à pied depuis Bab Boujloud.',
      en: 'Located in the heart of Fes el-Bali. Accessible on foot from Bab Boujloud as the old medina is pedestrian-only.',
      es: 'Situada en el corazón de Fes el-Bali.',
      tzm: 'ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⴳ ⴼⴰⵙ.',
      de: 'Im Herzen von Fes el-Bali gelegen.',
      it: 'Situata nel cuore di Fès el-Bali.',
      pt: 'Localizada no coração de Fes el-Bali.',
      zh: '位于非斯老城核心区，可从布日卢蓝门步行抵达。',
      nl: 'Gelegen in het hart van Fes el-Bali.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'رياض فاس العريق',
          fr: 'Riad Fes Maya',
          en: 'Riad Fes Maya Luxury',
          es: 'Riad Fes',
          tzm: 'ⵔⵢⴰⴹ',
          de: 'Riad Fes',
          it: 'Riad Fes',
          pt: 'Riad Fes',
          zh: '非斯玛雅豪华庭院酒店',
          nl: 'Riad Fes'
        },
        description: {
          ar: 'فندق تقليدي فاخر بوسط المدينة العتيقة.',
          fr: 'Palais traditionnel au cœur de la médina.',
          en: 'Luxurious traditional palace in the old medina.',
          es: 'Palacio tradicional.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Luxuriöser Palast.',
          it: 'Palazzo tradizionale.',
          pt: 'Palácio tradicional.',
          zh: '位于老城中心的豪华传统宫殿式酒店。',
          nl: 'Luxe traditioneel paleis.'
        },
        rating: 4.9,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم دار بلعزيز',
          fr: 'Restaurant Dar Belazize',
          en: 'Dar Belazize Restaurant',
          es: 'Restaurante Dar Belazize',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Restaurant Dar Belazize',
          it: 'Ristorante Dar Belazize',
          pt: 'Restaurante Dar Belazize',
          zh: '达尔贝拉齐兹餐厅',
          nl: 'Restaurant Dar Belazize'
        },
        description: {
          ar: 'أطباق مغربية أصيلة وأجواء أندلسية.',
          fr: 'Cuisine marocaine raffinée.',
          en: 'Refined Moroccan cuisine in an Andalusian setting.',
          es: 'Cocina refinada.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Raffinierte marokkanische Küche.',
          it: 'Cucina raffinata.',
          pt: 'Culinária refinada.',
          zh: '在安达卢西亚风情中品尝精致摩洛哥菜肴。',
          nl: 'Verfijnde Marokkaanse keuken.'
        },
        rating: 4.8,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'QAR-02',
      title: {
        ar: 'ختم جامعة القرويين التاريخي',
        fr: 'Cachet d’Al-Qarawiyyin',
        en: 'Al-Qarawiyyin Heritage Stamp',
        es: 'Sello de Al-Qarawiyyin',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵍܩⴰⵕⴰⵡⵉⵢⵢⵉⵏ',
        de: 'Al-Qarawiyyin-Stempel',
        it: 'Timbro di Al-Qarawiyyin',
        pt: 'Selo de Al-Qarawiyyin',
        zh: '卡拉维因印章',
        nl: 'Al-Qarawiyyin Erfgoedzegel'
      },
      description: {
        ar: 'وسام العلم والنور من قلب فاس العاصمة العلمية والروحية.',
        fr: 'Symbole du savoir et de la lumière depuis la capitale spirituelle.',
        en: 'Emblem of knowledge and light from the spiritual capital of Fez.',
        es: 'Emblema de conocimiento y luz.',
        tzm: 'ⵜⴰⵎⴰⵜⴰⵔⵜ ⵏ ⵜⵙⵙⵏⴰ.',
        de: 'Emblem des Wissens.',
        it: 'Emblema di conoscenza.',
        pt: 'Emblema de conhecimento.',
        zh: '来自精神之都非斯的知识与智慧象征。',
        nl: 'Embleem van kennis.'
      }
    },
    quizQuestions: [
      {
        id: 'qar-q1',
        targetMode: 'all',
        question: {
          ar: 'من أنشأ جامع وجامعة القرويين بفاس سنة 859م؟',
          fr: 'Qui a fondé Al-Qarawiyyin en 859 ?',
          en: 'Who founded Al-Qarawiyyin Mosque and University in 859 CE?',
          es: '¿Quién fundó Al-Qarawiyyin en 859?',
          tzm: 'ⵎⴰⵏⵉ ⵉⵙⵙⵏⵜⴰⵏ ⵍܩⴰⵕⴰⵡⵉⵢⵢⵉⵏ?',
          de: 'Wer gründete Al-Qarawiyyin 859?',
          it: 'Chi ha fondato Al-Qarawiyyin nel 859?',
          pt: 'Quem fundou Al-Qarawiyyin em 859?',
          zh: '是谁于859年创立了卡拉维因大学？',
          nl: 'Wie stichtte Al-Qarawiyyin in 859?'
        },
        options: [
          {
            ar: 'السيدة العالمة فاطمة الفهرية',
            fr: 'La savante Fatima al-Fihri',
            en: 'The scholar Fatima al-Fihri',
            es: 'La erudita Fatima al-Fihri',
            tzm: 'ⴼⴰⵟⵉⵎⴰ ⵍⴼⵀⵔⵉⵢⴰ',
            de: 'Fatima al-Fihri',
            it: 'Fatima al-Fihri',
            pt: 'Fatima al-Fihri',
            zh: '学者法蒂玛·菲赫里',
            nl: 'Fatima al-Fihri'
          },
          {
            ar: 'السلطان مولاي إدريس',
            fr: 'Moulay Idriss',
            en: 'Moulay Idriss',
            es: 'Moulay Idrís',
            tzm: 'ⵎⵓⵍⴰⵢ ⵉⴷⵔⵉⵙ',
            de: 'Moulay Idriss',
            it: 'Moulay Idriss',
            pt: 'Moulay Idriss',
            zh: '穆莱·伊德里斯',
            nl: 'Moulay Idriss'
          },
          {
            ar: 'ابن خلدون',
            fr: 'Ibn Khaldun',
            en: 'Ibn Khaldun',
            es: 'Ibn Jaldún',
            tzm: 'ⵉⴱⵏ ⵅⴰⵍⴷⵓⵏ',
            de: 'Ibn Chaldun',
            it: 'Ibn Khaldun',
            pt: 'Ibn Khaldun',
            zh: '伊本·赫勒敦',
            nl: 'Ibn Khaldun'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'أنشأت السيدة فاطمة الفهرية القرويين سنة 859م لتكون مسجداً ومدرسة جامعة.',
          fr: 'Fatima al-Fihri a fondé Al-Qarawiyyin en 859 comme mosquée et université.',
          en: 'Fatima al-Fihri founded Al-Qarawiyyin in 859 as a mosque and university.',
          es: 'Fatima al-Fihri fundó Al-Qarawiyyin en 859.',
          tzm: 'ⵜⵙⵙⵏⵜⴰ ⴼⴰⵟⵉⵎⴰ.',
          de: 'Fatima al-Fihri gründete Al-Qarawiyyin 859.',
          it: 'Fatima al-Fihri fondò Al-Qarawiyyin nel 859.',
          pt: 'Fatima al-Fihri fundou Al-Qarawiyyin em 859.',
          zh: '法蒂玛·菲赫里于859年创立卡拉维因作为清真寺与大学。',
          nl: 'Fatima al-Fihri stichtte Al-Qarawiyyin in 859.'
        }
      }
    ],
    threeDChallenge: {
      type: 'artifact_hunt',
      title: {
        ar: 'مخطوطات القرويين الفلكية',
        fr: 'Manuscrits astronomiques d’Al-Qarawiyyin',
        en: 'Al-Qarawiyyin Astronomical Manuscript Hunt',
        es: 'Manuscritos astronómicos',
        tzm: 'ⴰⵔⵣⵣⵓ ⵏ ⵉⵏⵓⴳⴳⵉⵜⵏ',
        de: 'Astronomische Manuskripte',
        it: 'Manoscritti astronomici',
        pt: 'Manuscritos astronômicos',
        zh: '卡拉维因天文手稿寻宝',
        nl: 'Astronomische manuscripten'
      },
      description: {
        ar: 'ابحث واستكشف الأدوات العلمية والمخطوطات النادرة المخفية في أروقة جامعة القرويين.',
        fr: 'Découvrez les instruments scientifiques et manuscrits rares cachés.',
        en: 'Discover hidden scientific instruments and rare manuscripts in the library.',
        es: 'Descubre instrumentos científicos.',
        tzm: 'ⴰⴼ ⵉⵎⴰⵙⵙⵏ.',
        de: 'Entdecken Sie wissenschaftliche Instrumente.',
        it: 'Scopri strumenti scientifici.',
        pt: 'Descubra instrumentos científicos.',
        zh: '在图书馆中发现隐藏的科学仪器与珍贵手稿。',
        nl: 'Ontdek wetenschappelijke instrumenten.'
      },
      instructions: {
        ar: 'انقر على النقاط المضيئة في المشهد ثلاثي الأبعاد لاكتشاف كنوز العلم.',
        fr: 'Cliquez sur les points lumineux en 3D.',
        en: 'Click glowing points in the 3D scene to reveal treasures.',
        es: 'Haz clic en los puntos brillantes.',
        tzm: 'ⵙⵙⴽⵏ ⵉⵙⵓⵖⴰⴷ.',
        de: 'Klicken Sie auf die leuchtenden Hotspots.',
        it: 'Clicca sui punti luminosi.',
        pt: 'Clique nos pontos brilhantes.',
        zh: '点击3D场景中的发光点以揭示知识宝藏。',
        nl: 'Klik op de gloeiende hotspots.'
      },
      successMessage: {
        ar: 'رائع! لقد اكتشفت أسرار الفلك والرياضيات الأندلسية والمغربية.',
        fr: 'Remarquable ! Vous avez découvert les trésors de la science.',
        en: 'Remarkable! You discovered Andalusian-Moroccan scientific treasures.',
        es: '¡Notable! Has descubierto los tesoros científicos.',
        tzm: 'ⵉⵖⵓⴷⴰ!',
        de: 'Bemerkenswert! Sie haben die wissenschaftlichen Schätze entdeckt.',
        it: 'Notevole! Hai scoperto i tesori scientifici.',
        pt: 'Notável! Você descobriu os tesouros científicos.',
        zh: '杰作！你成功发现了科学与天文学宝藏。',
        nl: 'Opmerkelijk! Je hebt de wetenschappelijke schatten ontdekt.'
      }
    },
    badgeColor: 'emerald'
  },
  {
    id: 'hassan2',
    city: {
      ar: 'الدار البيضاء (العاصمة الاقتصادية - مدينة كأس العالم 2030)',
      fr: 'Casablanca (Pôle économique - Ville hôte CDM 2030)',
      en: 'Casablanca (Economic Capital - 2030 World Cup Host)',
      es: 'Casablanca (Capital económica - Sede Mundial 2030)',
      tzm: 'ⴰⵏⴼⴰ',
      de: 'Casablanca (Wirtschaftshauptstadt - WM 2030)',
      it: 'Casablanca (Capitale economica - Sede Mondiali 2030)',
      pt: 'Casablanca (Capital econômica - Sede da Copa 2030)',
      zh: '卡萨布兰卡（经济之都 - 2030世界杯主办城市）',
      nl: 'Casablanca (Economische hoofdstad - WK 2030 Speelstad)'
    },
    era: {
      ar: 'العصر الحديث (1993 م) ومحطة كبرى لكأس العالم 2030',
      fr: 'Époque Moderne (1993) & Ville hôte Coupe du Monde 2030',
      en: 'Modern Era (1993) & 2030 FIFA World Cup Host City',
      es: 'Época Moderna (1993) y Sede Mundial 2030',
      tzm: 'ⵜⴰⵙⵓⵜ ⵜⴰⵜⵔⴰⵔⵜ (1993)',
      de: 'Moderne Ära (1993) & WM 2030',
      it: 'Epoca Moderna (1993) e Sede Mondiali 2030',
      pt: 'Era Moderna (1993) e Sede da Copa 2030',
      zh: '现代时期（1993年）与2030年世界杯主办城市',
      nl: 'Moderne Tijdperk (1993) & WK 2030 Speelstad'
    },
    title: {
      ar: 'مسجد الحسن الثاني (أطول صومعة بحرية في العالم)',
      fr: 'Mosquée Hassan II (Chef-d’œuvre sur l’Atlantique)',
      en: 'Hassan II Mosque (Atlantic Architectural Masterpiece)',
      es: 'Mezquita Hasán II (Obra maestra en el Atlántico)',
      tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⵏ ⵍⵃⴰⵙⴰⵏ ⵡⵉⵙⵙ ⵙⵉⵏ',
      de: 'Hassan-II.-Moschee (Meisterwerk am Atlantik)',
      it: 'Moschea di Hassan II (Capolavoro sull’Atlantico)',
      pt: 'Mesquita Hassan II (Obra-prima no Atlântico)',
      zh: '哈桑二世清真寺（傲视大西洋的建筑杰作）',
      nl: 'Hassan II-moskee (Meesterwerk aan de Atlantische Oceaan)'
    },
    shortDescription: {
      ar: 'تحفة معمارية شامخة تعانق المحيط الأطلسي، وتمزج مهارة الصنعة التقليدية المغربية ببراعة هندسية معاصرة.',
      fr: 'Chef-d’œuvre architectural embrassant l’Atlantique, fusionnant l’artisanat marocain et le génie moderne.',
      en: 'A towering architectural marvel overlooking the Atlantic Ocean, blending Moroccan artisan mastery with modern engineering.',
      es: 'Maravilla arquitectónica sobre el Atlántico que fusiona la artesanía marroquí.',
      tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⵜⴰⵎⵇⵔⴰⵏⵜ ⵏ ⵡⴰⵏⴼⴰ.',
      de: 'Ein überragendes architektonisches Wunderwerk am Atlantischen Ozean.',
      it: 'Un capolavoro architettonico affacciato sull’Oceano Atlantico.',
      pt: 'Uma maravilha arquitetônica com vista para o Atlântico.',
      zh: '一座巍峨耸立于大西洋之滨的建筑奇迹，完美融合传统手工艺与现代工程。',
      nl: 'Een torenhoog architectonisch wonder met uitzicht op de Atlantische Oceaan.'
    },
    historicalSummary: {
      ar: 'يتميز مسجد الحسن الثاني بأطول صومعة في العالم بارتفاع 210 أمتار، ومظلة متحركة فريدة، وليزر شعاعي يتجه نحو القبلة بمكة المكرمة.',
      fr: 'Inaugurée en 1993, la mosquée Hassan II possède le minaret le plus haut du monde (210m).',
      en: 'Inaugurated in 1993, the Hassan II Mosque features the world’s tallest minaret at 210 meters.',
      es: 'Inaugurada en 1993, cuenta con el minarete más alto del mundo (210 metros).',
      tzm: 'ⵜⴻⵜⵜⵓⵙⴽⴰⵍ ⵜⵎⵣⴳⵉⴷⴰ ⴳ 1993.',
      de: 'Die 1993 eingeweihte Moschee besitzt das mit 210 Metern höchste Minarett der Welt.',
      it: 'Inaugurata nel 1993, la moschea vanta il minareto più alto del mondo (210 metri).',
      pt: 'Inaugurada em 1993, a mesquita possui o minarete mais alto do mundo (210 metros).',
      zh: '哈桑二世清真寺于1993年落成，拥有全球最高的210米宣礼塔。',
      nl: 'De in 1993 ingewijde moskee heeft ’s werelds hoogste minaret (210 meter).'
    },
    humanStory: {
      name: {
        ar: 'المعلم عبد الله (شيخ نقاشي الزليج والخشب)',
        fr: 'Maâlem Abdellah (Maître zelligeur)',
        en: 'Maalem Abdellah (Master Artisan)',
        es: 'Maestro Abdellah (Artesano)',
        tzm: 'ⴰⵎⵄⵍⵍⵎ ⵄⴱⴷⵍⵍⴰⵀ',
        de: 'Maalem Abdellah',
        it: 'Maestro Abdellah',
        pt: 'Maestro Abdellah',
        zh: '阿卜杜拉大师（工艺大师）',
        nl: 'Maester Abdellah'
      },
      role: {
        ar: 'حارس أسرار الهندسة الزخرفية المغربية',
        fr: 'Conservateur des arts géométriques',
        en: 'Guardian of Moroccan Geometric Arts',
        es: 'Guardián de las artes geométricas',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ ⵏ ⵜⵥⵓⵕⵉ',
        de: 'Hüter der Geometriekunst',
        it: 'Custode delle arti geometriche',
        pt: 'Guardião das artes geométricas',
        zh: '摩洛哥几何艺术守护者',
        nl: 'Bewaker van geometrische kunsten'
      },
      story: {
        ar: 'أمضى المعلم عبد الله سنوات طويلة ينقش الزخارف الهندسية المعقدة يدوياً، معتبراً كل بلاطة زليج نبضاً حياً.',
        fr: 'Abdellah a passé de longues années à ciseler les mosaïques géométriques à la main.',
        en: 'Abdellah spent years hand-chiseling intricate geometric mosaics, breathing the soul of eternal heritage into every tile.',
        es: 'Abdellah pasó largos años cincelando mosaicos a mano.',
        tzm: 'ⵉⵙⵙⵏ ⵄⴱⴷⵍⵍⴰⵀ ⵜⴰⵥⵓⵕⵉ.',
        de: 'Abdellah verbrachte viele Jahre damit, geometrische Mosaiken zu meißeln.',
        it: 'Abdellah ha trascorso anni a cesellare mosaici.',
        pt: 'Abdellah passou longos anos cinzelando mosaicos.',
        zh: '阿卜杜拉数年如一日地手工精雕细琢几何马赛克，将永恒传承的灵魂注入每一块瓷砖中。',
        nl: 'Abdellah bracht lange jaren door met het beitelen van mozaïeken.'
      },
      quote: {
        ar: '"الزليج ليس حجارة ميتة، بل هو نغم هندسي يغني بحب الجمال والإتقان الأبدي."',
        fr: '« Le zellige n’est pas de la pierre morte, mais une mélodie géométrique. »',
        en: '"Zellige is not dead stone, but a living geometric melody singing of harmony and perfection."',
        es: '« El zellige no es piedra muerta, sino una melodía geométrica. »',
        tzm: '« ⴰⵣⵍⵉⴳ ⵓⵔ ⵉⴳⵉ ⴰⵥⵕⵓ ⵉⵎⵎⵓⵜⵏ. »',
        de: '„Zellige ist kein toter Stein, sondern eine geometrische Melodie.“',
        it: '« Lo zellige non è pietra morta, ma una melodia geometrica. »',
        pt: '« O zellige não é pedra morta, mas uma melodia geométrica. »',
        zh: '“马赛克绝非死寂的石头，而是歌颂和谐与完美的几何旋律。”',
        nl: '„Zellige is geen dode steen, maar een geometrische melodie.“'
      }
    },
    culturalTip: {
      ar: 'الدار البيضاء قلب الاقتصاد النابض ومحطة رئيسية لكأس العالم 2030؛ استمتع بزيارة الكورنيش.',
      fr: 'Casablanca, poumon économique et ville hôte de la Coupe du Monde 2030. Profitez de la corniche.',
      en: 'Casablanca is an economic powerhouse and 2030 World Cup host city. Enjoy the scenic corniche.',
      es: 'Casablanca es la capital económica y sede del Mundial 2030.',
      tzm: 'ⴰⵏⴼⴰ ⵜⴳⴰ ⵜⴰⵎⴰⵏⴰⵖⵜ.',
      de: 'Casablanca ist das wirtschaftliche Zentrum und WM 2030 Austragungsort.',
      it: 'Casablanca è il motore economico e sede dei Mondiali 2030.',
      pt: 'Casablanca é o motor econômico e sede da Copa 2030.',
      zh: '卡萨布兰卡是经济引擎与2030世界杯主办城市，尽情漫步滨海大道吧。',
      nl: 'Casablanca is de economische motor en WK 2030-speelstad.'
    },
    worldCupCity: true,
    coordinates: { lat: 33.6086, lng: -7.6328 },
    imageUrl: 'https://images.unsplash.com/photo-1577926405892-a85992a6048d?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'يقع المسجد على ساحل المحيط الأطلسي قرب وسط الدار البيضاء. يمكن الوصول إليه بسهولة عبر قطار الترامواي.',
      fr: 'Situé sur la côte atlantique de Casablanca. Accessible facilement en tramway.',
      en: 'Located on Casablanca’s Atlantic coast. Easily accessible via the tramway or red petit taxis.',
      es: 'Situado en la costa atlántica de Casablanca.',
      tzm: 'ⵏⵏⵉⴳ ⵢⵉⵍⵍ ⵏ ⵡⴰⵏⴼⴰ.',
      de: 'An der Atlantikküste von Casablanca gelegen.',
      it: 'Situata sulla costa atlantica di Casablanca.',
      pt: 'Localizada na costa atlântica de Casablanca.',
      zh: '位于卡萨布兰卡大西洋海岸，可乘坐有轨电车轻松抵达。',
      nl: 'Gelegen aan de Atlantische kust van Casablanca.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق حياة ريجنسي الدار البيضاء',
          fr: 'Hyatt Regency Casablanca',
          en: 'Hyatt Regency Casablanca',
          es: 'Hyatt Regency',
          tzm: 'ⵀⴰⵢⴰⵜ',
          de: 'Hyatt Regency',
          it: 'Hyatt Regency',
          pt: 'Hyatt Regency',
          zh: '卡萨布兰卡凯悦酒店',
          nl: 'Hyatt Regency'
        },
        description: {
          ar: 'فندق عالمي فاخر قرب المدينة القديمة والمحيط.',
          fr: 'Hôtel de luxe au cœur de la métropole.',
          en: 'Luxury hotel in the heart of the metropolis near the Atlantic.',
          es: 'Hotel de lujo.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Luxushotel.',
          it: 'Hotel di lusso.',
          pt: 'Hotel de luxo.',
          zh: '位于大都市中心靠近大西洋的豪华酒店。',
          nl: 'Luxe hotel.'
        },
        rating: 4.8,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم ريكس كافيه الشهير',
          fr: 'Rick’s Café Casablanca',
          en: 'Rick’s Café Casablanca',
          es: 'Rick’s Café',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Rick’s Café',
          it: 'Rick’s Café',
          pt: 'Rick’s Café',
          zh: '卡萨布兰卡里克咖啡馆',
          nl: 'Rick’s Café'
        },
        description: {
          ar: 'مستوحى من الفيلم الشهير، يقدم مأكولات بحرية ومغربية فاخرة.',
          fr: 'Inspiré du film culte, cuisine raffinée.',
          en: 'Inspired by the classic movie, offering fine dining and jazz.',
          es: 'Inspirado en la película.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Inspiriert vom Kultfilm.',
          it: 'Ispirato al film cult.',
          pt: 'Inspirado no filme cult.',
          zh: '灵感源自经典电影，提供精致餐饮。',
          nl: 'Geïnspireerd door de cultfilm.'
        },
        rating: 4.7,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'CAS-03',
      title: {
        ar: 'ختم الدار البيضاء وكأس العالم 2030',
        fr: 'Cachet de Casablanca & CDM 2030',
        en: 'Casablanca & 2030 World Cup Stamp',
        es: 'Sello de Casablanca y Mundial 2030',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵡⴰⵏⴼⴰ',
        de: 'Casablanca & WM 2030 Stempel',
        it: 'Timbro di Casablanca e Mondiali 2030',
        pt: 'Selo de Casablanca e Copa 2030',
        zh: '卡萨布兰卡与2030世界杯印章',
        nl: 'Casablanca & WK 2030 Zegel'
      },
      description: {
        ar: 'رمز الحداثة والانفتاح على ضفاف الأطلسي ومستقبل المونديال.',
        fr: 'Symbole de modernité et d’ouverture sur l’Atlantique.',
        en: 'Symbol of modernity, Atlantic openness, and the 2030 World Cup future.',
        es: 'Símbolo de modernidad y apertura atlántica.',
        tzm: 'ⵜⴰⵎⴰⵜⴰⵔⵜ ⵏ ⵜⵜⵔⴰⵔⵜ.',
        de: 'Symbol der Modernität und Atlantik-Offenheit.',
        it: 'Simbolo di modernità e apertura atlantica.',
        pt: 'Símbolo de modernidade e abertura atlântica.',
        zh: '现代化、大西洋开放胸怀与世界杯未来的象征。',
        nl: 'Symbool van moderniteit en Atlantische openheid.'
      }
    },
    quizQuestions: [
      {
        id: 'cas-q1',
        targetMode: 'all',
        question: {
          ar: 'ما الذي يميز صومعة مسجد الحسن الثاني بالدار البيضاء؟',
          fr: 'Qu’est-ce qui caractérise le minaret de la mosquée Hassan II ?',
          en: 'What unique architectural feat characterizes the minaret of Hassan II Mosque?',
          es: '¿Qué característica única define al minarete?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⵜⴰⵎⴰⵜⴰⵔⵜ ⵏ ⵜⵎⵣⴳⵉⴷⴰ?',
          de: 'Was zeichnet das Minarett aus?',
          it: 'Cosa caratterizza il minareto?',
          pt: 'O que caracteriza o minarete?',
          zh: '哈桑二世清真寺宣礼塔的独特之处是什么？',
          nl: 'Wat kenmerkt de minaret?'
        },
        options: [
          {
            ar: 'أنه يضم أطول صومعة في العالم بـ 210 أمتار',
            fr: 'Il abrite le minaret le plus haut du monde (210m)',
            en: 'It is the world’s tallest minaret at 210 meters',
            es: 'Es el minarete más alto del mundo (210 metros)',
            tzm: 'ⵉⴳⴰ ⴰⵏⵙⴰ ⴰⵎⴰⵜⵜⴰⵢ (210ⵎ)',
            de: 'Es ist das mit 210 Metern höchste Minarett der Welt',
            it: 'È il minarete più alto del mondo con i suoi 210 metri',
            pt: 'É o minarete mais alto do mundo com 210 metros',
            zh: '它是世界上最高的宣礼塔（210米）',
            nl: 'Het is de hoogste minaret ter wereld op 210 meter'
          },
          {
            ar: 'أنه بُني في العصر الروماني',
            fr: 'Il a été construit à l’époque romaine',
            en: 'It was built in the Roman era',
            es: 'Fue construido en la época romana',
            tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⴳ ⵕⵓⵎⴰ',
            de: 'Er wurde in der Römerzeit erbaut',
            it: 'È stato costruito in epoca romana',
            pt: 'Foi construído na era romana',
            zh: '它建于罗马时代',
            nl: 'Het is gebouwd in de Romeinse tijd'
          },
          {
            ar: 'أنه مصنوع بالكامل من الخشب',
            fr: 'Il est entièrement fait de bois',
            en: 'It is made entirely of wood',
            es: 'Está hecho enteramente de madera',
            tzm: 'ⵉⴳⴰ ⵙ ⵓⵙⴽⵍⴰ',
            de: 'Er besteht komplett aus Holz',
            it: 'È fatto interamente di legno',
            pt: 'É feito inteiramente de madeira',
            zh: '它完全由木头制成',
            nl: 'Het is volledig gemaakt van hout'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'مسجد الحسن الثاني يضم أطول صومعة في العالم بارتفاع 210 أمتار.',
          fr: 'Le minaret de la mosquée Hassan II culmine à 210 mètres, un record mondial.',
          en: 'Hassan II Mosque boasts the world’s tallest minaret at 210 meters.',
          es: 'La Mezquita Hasán II alberga el minarete más alto del mundo.',
          tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⵜⵓⵙⵙⵉ ⴰⵏⵙⴰ ⴰⵎⴰⵜⵜⴰⵢ.',
          de: 'Die Hassan-II.-Moschee besitzt das höchste Minarett der Welt.',
          it: 'La Moschea di Hassan II vanta il minareto più alto del mondo.',
          pt: 'A Mesquita Hassan II possui o minarete mais alto do mundo.',
          zh: '哈桑二世清真寺拥有210米高的世界最高宣礼塔。',
          nl: 'De Hassan II-moskee heeft ’s werelds hoogste minaret.'
        }
      }
    ],
    threeDChallenge: {
      type: 'era_transform',
      title: {
        ar: 'تناغم العمارة والمحيط الأطلسي',
        fr: 'Harmonie architecturale sur l’Atlantique',
        en: 'Architectural Harmony on the Atlantic Ocean',
        es: 'Armonía arquitectónica en el Atlántico',
        tzm: 'ⵜⴰⵙⵏⵙⵉⵜ ⵏ ⵓⵥⴽⴽⴰ',
        de: 'Architektonische Harmonie am Atlantik',
        it: 'Armonia architettonica sull’Atlantico',
        pt: 'Harmonia arquitetônica no Atlântico',
        zh: '大西洋之滨的建筑和谐交融',
        nl: 'Architectonische harmonie aan de Atlantische Oceaan'
      },
      description: {
        ar: 'استكشف التفاعل بين الهندسة الإسلامية المعاصرة وتصاميم الأمواج البحرية في نموذج ثلاثي الأبعاد.',
        fr: 'Explorez l’interaction entre la géométrie islamique et les vagues.',
        en: 'Explore the interaction between contemporary Islamic geometry and marine Atlantic waves in 3D.',
        es: 'Explora la interacción entre la geometría y las olas.',
        tzm: 'ⵙⵙⴽⵏ ⵜⵉⵥⵕⵉ ⵏ ⵓⵥⴽⴽⴰ.',
        de: 'Erkunden Sie das Zusammenspiel in 3D.',
        it: 'Esplora l’interazione in 3D.',
        pt: 'Explore a interação em 3D.',
        zh: '在三维模型中探索当代伊斯兰几何美学与大西洋海浪。',
        nl: 'Verken de wisselwerking in 3D.'
      },
      instructions: {
        ar: 'قم بتدوير النموذج واستعراض تفاصيل الصنعة التقليدية من زليج وخشب منقوش.',
        fr: 'Faites pivoter le modèle et observez les détails du zellige.',
        en: 'Rotate the 3D model and examine zellige tilework and carved woodwork.',
        es: 'Rota el modelo y examina los detalles.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⴰⵎⵓⴷⴷⵓ.',
        de: 'Rotieren Sie das 3D-Modell.',
        it: 'Ruota il modello 3D.',
        pt: 'Gire o modelo 3D.',
        zh: '旋转3D模型，细致鉴赏马赛克与木雕。',
        nl: 'Roteer het 3D-model.'
      },
      successMessage: {
        ar: 'أبهرت العالم برؤيتك الفنية للهندسة المعمارية المغربية الأطلسية.',
        fr: 'Vous avez brillamment exploré ce chef-d’œuvre architectural.',
        en: 'You brilliantly explored this magnificent architectural masterpiece.',
        es: '¡Has explorado brillantemente esta obra maestra!',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Sie haben dieses Meisterwerk glänzend erkundet.',
        it: 'Hai esplorato brillantemente questo capolavoro.',
        pt: 'Você explorou brilhantemente esta obra-prima.',
        zh: '你极其出色的探索了这座宏伟的建筑杰作！',
        nl: 'Je hebt dit meesterwerk briljant verkend.'
      }
    },
    badgeColor: 'cyan'
  },
  {
    id: 'koutoubia',
    city: {
      ar: 'مراكش الحمراء (عاصمة المرابطين والموحدين - مدينة كأس العالم 2030)',
      fr: 'Marrakech (Capitale impériale - Ville hôte CDM 2030)',
      en: 'Marrakech (Imperial City - 2030 World Cup Host)',
      es: 'Marrakech (Ciudad imperial - Sede Mundial 2030)',
      tzm: 'ⵎⵕⵕⴰⴽⵛ',
      de: 'Marrakesch (Kaiserstadt - WM 2030)',
      it: 'Marrakech (Città imperiale - Sede Mondiali 2030)',
      pt: 'Marraquexe (Cidade imperial - Sede da Copa 2030)',
      zh: '马拉喀什（红城 - 2030世界杯主办城市）',
      nl: 'Marrakesch (Keizerstad - WK 2030 Speelstad)'
    },
    era: {
      ar: 'العصر الموحدي (القرن 12 م) ومحطة كبرى لكأس العالم 2030',
      fr: 'Époque Almohade (XIIe siècle) & Ville hôte CDM 2030',
      en: 'Almohad Era (12th c.) & 2030 FIFA World Cup Host City',
      es: 'Época Almohade (siglo XII) y Sede Mundial 2030',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⵎⵓⵃⴷⵉⵢⵏ',
      de: 'Almohaden-Ära (12. Jh.) & WM 2030',
      it: 'Epoca Almohade (XII sec.) e Sede Mondiali 2030',
      pt: 'Era Almóada (século XII) e Sede da Copa 2030',
      zh: '阿尔穆哈德王朝（12世纪）与2030年世界杯主办城市',
      nl: 'Almohaden-tijdperk (12e eeuw) & WK 2030 Speelstad'
    },
    title: {
      ar: 'جامع الكتبية والحدائق المحيطة (جوهرة مراكش)',
      fr: 'Mosquée de la Koutoubia & Jardins',
      en: 'Koutoubia Mosque & Gardens (Jewel of Marrakech)',
      es: 'Mezquita de la Kutubía y Jardines',
      tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⵏ ⵜⴽⵓⵜⵓⴱⵢⴰ',
      de: 'Koutoubia-Moschee & Gärten',
      it: 'Moschea della Koutoubia e Giardini',
      pt: 'Mesquita Koutoubia e Jardins',
      zh: '库图比亚清真寺与花园（马拉喀什之明珠）',
      nl: 'Koutoubia-moskee & Tuinen'
    },
    shortDescription: {
      ar: 'جوهرة العمارة الموحدية الشامخة في قلب مراكش الحمراء، ورمز الأناقة والتناسق الهندسي.',
      fr: 'Joyau de l’architecture almohade au cœur de Marrakech, symbole d’élégance.',
      en: 'A towering jewel of Almohad architecture standing proud in red Marrakech.',
      es: 'Joya de la arquitectura almohade en el corazón de Marrakech.',
      tzm: 'ⵜⴰⵎⵣⴳⵉⴷⴰ ⵜⴰⵎⵇⵔⴰⵏⵜ ⵏ ⵎⵕⵕⴰⴽⵛ.',
      de: 'Ein überragendes Juwel der Almohaden-Architektur in Marrakesch.',
      it: 'Un imponente gioiello dell’architettura almohade a Marrakech.',
      pt: 'Uma joia imponente da arquitetura almóada em Marraquexe.',
      zh: '巍峨耸立于红城马拉喀什中心的阿尔穆哈德建筑明珠。',
      nl: 'Een torenhoog juweel van de Almohaden-architectuur in Marrakesch.'
    },
    historicalSummary: {
      ar: 'شُيدت الكتبية في القرن الثاني عشر الميلادي (حوالي 1158م) في عهد الدولة الموحدية. وتُعتبر صومعتها النموذج الأساسي الذي أُلهمت منه صومعة حسان بالرباط.',
      fr: 'Érigée au XIIe siècle sous les Almohades, son minaret a servi de modèle à la Tour Hassan.',
      en: 'Erected in the 12th century under the Almohads, its majestic minaret served as the prototype for Rabat’s Tour Hassan.',
      es: 'Erigida en el siglo XII bajo los almohades, su minarete sirvió de modelo.',
      tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⵜⴽⵓⵜⵓⴱⵢⴰ ⴳ ⵜⵙⵓⵜ 12.',
      de: 'Im 12. Jahrhundert unter den Almohaden erbaut.',
      it: 'Eretta nel XII secolo sotto gli Almohadi.',
      pt: 'Erguida no século XII sob os almóadas.',
      zh: '库图比亚清真寺建于12世纪阿尔穆哈德王朝，其宏伟的宣礼塔成为拉巴特哈桑塔的蓝本。',
      nl: 'Gebouwd in de 12e eeuw onder de Almohaden.'
    },
    humanStory: {
      name: {
        ar: 'إبراهيم الصنهاجي (خبير النقش الحجري)',
        fr: 'Ibrahim Sanhaji (Sculpteur sur pierre)',
        en: 'Ibrahim Sanhaji (Stone Mason)',
        es: 'Ibrahim Sanhaji',
        tzm: 'ⵉⴱⵔⴰⵀⵉⵎ ⵏ ⵙⵏⵀⴰⵊⵉ',
        de: 'Ibrahim Sanhaji',
        it: 'Ibrahim Sanhaji',
        pt: 'Ibrahim Sanhaji',
        zh: '易卜拉欣·桑哈吉（石雕专家）',
        nl: 'Ibrahim Sanhaji'
      },
      role: {
        ar: 'حارس التراث المعماري المراكشي الأصيل',
        fr: 'Expert en patrimoine architectural',
        en: 'Architectural Heritage Expert',
        es: 'Expert en patrimonio',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ ⵏ ⵓⵥⴽⴽⴰ',
        de: 'Experte für Kulturerbe',
        it: 'Esperto di patrimonio',
        pt: 'Especialista em patrimônio',
        zh: '建筑遗产专家',
        nl: 'Erfgoedexpert'
      },
      story: {
        ar: 'يكرس إبراهيم جهوده لترميم وصيانة الزخارف الحجرية للكتبية، شارك الأجيال الجديدة كيف كانت الأحجار تُنحَت بدقة.',
        fr: 'Ibrahim restaure les décors sculptés de la Koutoubia.',
        en: 'Ibrahim dedicates his craft to restoring Koutoubia’s stone carvings, teaching youth how stones were chiseled.',
        es: 'Ibrahim restaura los decorados.',
        tzm: 'ⵢⴻⵙⵙⵓⴼⵖⴷ ⵉⴱⵔⴰⵀⵉⵎ.',
        de: 'Ibrahim widmet sein Handwerk der Restaurierung.',
        it: 'Ibrahim restaura i fregi.',
        pt: 'Ibrahim restaura os entalhes.',
        zh: '易卜拉欣致力于修复库图比亚的精美石雕，向年轻一代传授精湛的雕刻技艺。',
        nl: 'Ibrahim wijdt zijn ambacht aan het herstellen.'
      },
      quote: {
        ar: '"كل نقش في صومعة الكتبية يحكي قصة فنان أحب وطنه وخلد اسمه بالإتقان."',
        fr: '« Chaque gravure sur le minaret raconte l’amour d’un artiste. »',
        en: '"Every engraving on the minaret tells an artist\'s devotion to timeless perfection."',
        es: '« Cada grabado en el minarete susurra la devoción. »',
        tzm: '« ⵎⴽⵓⴷ ⴰⵣⵔⴰⴼ ⴷⴳ ⵜⴽⵓⵜⵓⴱⵢⴰ. »',
        de: '„Jede Gravur flüstert die Hingabe eines Handwerkers.“',
        it: '« Ogni incisione sul minareto sussurra la devozione. »',
        pt: '« Cada gravação no minarete sussurra a devoção. »',
        zh: '“宣礼塔上的每一处雕刻，都在诉说着工匠对完美的毕生奉献。”',
        nl: '„Elke gravure fluistert de toegewijde perfectie.“'
      }
    },
    culturalTip: {
      ar: 'لا تفوت فرصة زيارة ساحة جامع الفنا القريبة عند غروب الشمس لتستمتع بالحلقات الموسيقية.',
      fr: 'Ne manquez pas la place Jemaa el-Fna au coucher du soleil.',
      en: 'Don’t miss Jemaa el-Fnaa square at sunset to experience traditional storytellers and musicians.',
      es: 'No te pierdas la plaza Jemaa el-Fna al atardecer.',
      tzm: 'ⴰⵔⵣⵣⵓ ⵖⵔ ⵊⴰⵎⵄ ⵍⴼⵏⴰ.',
      de: 'Verpassen Sie nicht den Platz Jemaa el-Fnaa bei Sonnenuntergang.',
      it: 'Non perdetevi la piazza Jemaa el-Fna al tramonto.',
      pt: 'Não perca a praça Jemaa el-Fnaa ao pôr do sol.',
      zh: '切勿错过日落时分的杰玛艾elf-纳广场，体验传统说书人与音乐魅力。',
      nl: 'Mis het Jemaa el-Fnaa-plein bij zonsondergang niet.'
    },
    worldCupCity: true,
    coordinates: { lat: 31.6242, lng: -7.9936 },
    imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'تقع الكتبية في قلب مراكش على بعد خطوات من ساحة جامع الفنا. يمكن الوصول إليها مشياً على الأقدام.',
      fr: 'Située au cœur de Marrakech, à deux pas de Jemaa el-Fna. Accessible à pied.',
      en: 'Located in the heart of Marrakech, steps from Jemaa el-Fnaa square. Easily reachable on foot.',
      es: 'Situada en el corazón de Marrakech.',
      tzm: 'ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⴳ ⵎⵕⵕⴰⴽⵛ.',
      de: 'Im Herzen von Marrakesch gelegen.',
      it: 'Situata nel cuore di Marrakech.',
      pt: 'Localizada no coração de Marraquexe.',
      zh: '位于马拉喀什市中心，紧邻杰玛艾尔纳广场，步行即可到达。',
      nl: 'Gelegen in het hart van Marrakesch.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'لا مامونيا مراكش العريق',
          fr: 'La Mamounia Marrakech',
          en: 'La Mamounia Luxury Hotel',
          es: 'La Mamounia',
          tzm: 'ⵎⴰⵎⵓⵏⵢⴰ',
          de: 'La Mamounia',
          it: 'La Mamounia',
          pt: 'La Mamounia',
          zh: '马拉喀什传奇曼宁酒店',
          nl: 'La Mamounia'
        },
        description: {
          ar: 'أفخم فندق تاريخي عالمي بحدائق ساحرة.',
          fr: 'Palais mythique et luxueux.',
          en: 'Legendary luxury palace hotel surrounded by stunning royal gardens.',
          es: 'Palacio de lujo.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Legendäres Luxushotel.',
          it: 'Palazzo di lusso leggendario.',
          pt: 'Palácio de luxo lendário.',
          zh: '被誉为世界传奇的豪华皇宫酒店。',
          nl: 'Legendarisch luxepaleis.'
        },
        rating: 4.9,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم دار الباشا',
          fr: 'Dar Moha Marrakech',
          en: 'Dar Moha Restaurant',
          es: 'Dar Moha',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Dar Moha',
          it: 'Dar Moha',
          pt: 'Dar Moha',
          zh: '达尔莫哈高档餐厅',
          nl: 'Dar Moha'
        },
        description: {
          ar: 'مأكولات مغربية ملكية في قصر تاريخي بأجواء ساحرة.',
          fr: 'Gastronomie marocaine d’exception.',
          en: 'Exceptional royal Moroccan gastronomy served in a historic riad.',
          es: 'Gastronomía real.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Königliche marokkanische Gastronomie.',
          it: 'Gastronomia reale.',
          pt: 'Gastronomia real.',
          zh: '在历史悠久的庭院中享用顶级摩洛哥美食。',
          nl: 'Koninklijke Marokkaanse gastronomie.'
        },
        rating: 4.8,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'MRK-04',
      title: {
        ar: 'ختم مراكش الحمراء وكأس العالم 2030',
        fr: 'Cachet de Marrakech & CDM 2030',
        en: 'Marrakech & 2030 World Cup Stamp',
        es: 'Sello de Marrakech y Mundial 2030',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵎⵕⵕⴰⴽⵛ',
        de: 'Marrakesch & WM 2030 Stempel',
        it: 'Timbro di Marrakech e Mondiali 2030',
        pt: 'Selo de Marraquexe e Copa 2030',
        zh: '马拉喀什与2030世界杯印章',
        nl: 'Marrakesch & WK 2030 Zegel'
      },
      description: {
        ar: 'عبق التاريخ، نبض الثقافة، ومستقبل المونديال بمراكش الحمراء.',
        fr: 'Parfums d’histoire et pouls culturel vibrant de Marrakech.',
        en: 'Fragrance of history, vibrant cultural pulse, and 2030 World Cup host.',
        es: 'Perfumes de historia y pulso cultural en Marrakech.',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵎⵕⵕⴰⴽⵛ.',
        de: 'Duft der Geschichte und Kulturpuls in Marrakesch.',
        it: 'Profumo di storia e polso culturale a Marrakech.',
        pt: 'Perfume de história e pulso cultural em Marraquexe.',
        zh: '马拉喀什的历史芬芳、文化脉搏与世界杯主办城市的荣耀。',
        nl: 'Geur van geschiedenis en levendige cultuur in Marrakesch.'
      }
    },
    quizQuestions: [
      {
        id: 'mrk-q1',
        targetMode: 'all',
        question: {
          ar: 'ما هي المعالم التي استلهمت تصميمها من صومعة الكتبية بمراكش؟',
          fr: 'Quels monuments ont été inspirés par la Koutoubia ?',
          en: 'Which monuments were inspired by the Koutoubia minaret?',
          es: '¿Qué monumentos se inspiraron en la Kutubía?',
          tzm: 'ⵎⴰⵏⵉ ⵉⵙⵙⵏⵜⴰⵏ ⵜⴰⵎⴰⵜⴰⵔⵜ?',
          de: 'Welche Monumente wurden von der Koutoubia inspiriert?',
          it: 'Quali monumenti sono stati ispirati dalla Koutoubia?',
          pt: 'Quais monumentos foram inspirados pela Koutoubia?',
          zh: '哪些建筑的灵感源自库图比亚宣礼塔？',
          nl: 'Welke monumenten werden geïnspireerd door de Koutoubia?'
        },
        options: [
          {
            ar: 'صومعة حسان بالرباط والخيرالدا بإشبيلية',
            fr: 'La Tour Hassan à Rabat et la Giralda à Séville',
            en: 'Tour Hassan in Rabat and Giralda in Seville',
            es: 'La Tour Hassan en Rabat y la Giralda en Sevilla',
            tzm: 'ⵜⵓⵔ ⵃⴰⵙⴰⵏ ⴷ ⵜⴳⵉⵔⴰⵍⴷⴰ',
            de: 'Tour Hassan in Rabat und Giralda in Sevilla',
            it: 'Tour Hassan a Rabat e Giralda a Siviglia',
            pt: 'Tour Hassan em Rabat e Giralda em Sevilha',
            zh: '拉巴特的哈桑塔与塞维利亚的吉拉尔达塔',
            nl: 'Tour Hassan in Rabat en Giralda in Sevilla'
          },
          {
            ar: 'أهرامات الجيزة',
            fr: 'Les pyramides de Gizeh',
            en: 'The Giza Pyramids',
            es: 'Las pirámides de Guiza',
            tzm: 'ⵉⴱⵉⵔⴰⵎⵉⴷⵏ',
            de: 'Die Pyramiden von Gizeh',
            it: 'Le piramidi di Giza',
            pt: 'As pirâmides de Gizé',
            zh: '吉萨金字塔群',
            nl: 'De piramides van Gizeh'
          },
          {
            ar: 'سور الصين العظيم',
            fr: 'La Grande Muraille de Chine',
            en: 'The Great Wall of China',
            es: 'La Gran Muralla China',
            tzm: 'ⴰⵙⵓⵔ ⵏ ⵛⵉⵏⴰ',
            de: 'Die Chinesische Mauer',
            it: 'La Grande Muraglia',
            pt: 'A Grande Muralha',
            zh: '中国万里长城',
            nl: 'De Grote Muur'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'شكلت صومعة الكتبية النموذج المعماري الأندلسي المغاربي الأبرز لعدة صوامع عالمية.',
          fr: 'La Koutoubia a servi de modèle architectonique majeur.',
          en: 'The Koutoubia served as a primary architectural model across the Islamic West.',
          es: 'La Kutubía sirvió como modelo arquitectónico.',
          tzm: 'ⵜⴽⴽⴰⵏⵜⵜ ⴷ ⴰⵎⴷⵢⴰ.',
          de: 'Die Koutoubia diente als architektonisches Modell.',
          it: 'La Koutoubia servì da modello.',
          pt: 'A Koutoubia serviu como modelo.',
          zh: '库图比亚清真寺是伊斯兰世界与西班牙最重要的建筑原型。',
          nl: 'De Koutoubia diende als architectonisch model.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'تنسيق الحديقة والصومعة الموحدية',
        fr: 'Harmonie des jardins et du minaret almohade',
        en: 'Almohad Minaret & Garden Symmetry',
        es: 'Armonía de jardines y minarete',
        tzm: 'ⴰⵙⵙⵓⴷⵙ ⵏ ⵜⴽⵓⵜⵓⴱⵢⴰ',
        de: 'Minarett & Garten-Symmetrie',
        it: 'Simmetria minareto e giardini',
        pt: 'Simetria do minarete e jardins',
        zh: '阿尔穆哈德宣礼塔与花园对称',
        nl: 'Minaret & tuinsymmetrie'
      },
      description: {
        ar: 'قم بترتيب العناصر الهندسية والأقواس المتشابكة لطراز صومعة الكتبية في مشهد تفاعلي ثلاثي الأبعاد.',
        fr: 'Agencez les éléments géométriques et les arcs entrelacés de la Koutoubia.',
        en: 'Arrange the geometric arches and motifs of the Koutoubia in 3D.',
        es: 'Organiza los elementos geométricos en 3D.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Ordnen Sie die geometrischen Elemente in 3D an.',
        it: 'Disponi gli elementi geometrici in 3D.',
        pt: 'Organize os elementos geométricos em 3D.',
        zh: '在3D中排列库图比亚风格的几何拱券。',
        nl: 'Rangschik de geometrische elementen in 3D.'
      },
      instructions: {
        ar: 'ركب قطع الزخرفة الموحدية في مكانها المناسب لإكمال اللوحة المعمارية.',
        fr: 'Assemblez les décors almohades à leur place exacte.',
        en: 'Assemble the Almohad decorative elements in their correct spots.',
        es: 'Ensambla los decorados almohades.',
        tzm: 'ⵙⵙⴽⵛⵎ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Setzen Sie die Dekorelemente ein.',
        it: 'Assembla i componenti decorativi.',
        pt: 'Monte os componentes decorativos.',
        zh: '将阿尔穆哈德装饰构件拼装至正确位置。',
        nl: 'Monteer de decoratieve componenten.'
      },
      successMessage: {
        ar: 'أبدعت! لقد أظهرت فهماً راقياً للهندسة الموحدية.',
        fr: 'Brillant ! Vous avez maîtrisé l’élégance de l’art almohade.',
        en: 'Brilliant! You mastered Almohad architectural elegance.',
        es: '¡Brillante! Has dominado el arte almohade.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Brillant! Sie haben die Almohaden-Kunst gemeistert.',
        it: 'Brillante! Hai padroneggiato l’arte almohade.',
        pt: 'Brilhante! Você dominou a arte almóada.',
        zh: '太出色了！你完美掌握了阿尔穆哈德艺术的优雅。',
        nl: 'Briljant! Je hebt de Almohaden-kunst beheerst.'
      }
    },
    badgeColor: 'rose'
  },
  {
    id: 'aitbenhaddou',
    city: {
      ar: 'ورزازات / آيت بن حدو',
      fr: 'Ouarzazate / Aït Benhaddou',
      en: 'Ouarzazate / Ait Benhaddou',
      es: 'Uarzazate / Aït Benhaddou',
      tzm: 'ⵡⴰⵔⵣⴰⵣⴰⵜ / ⴰⵢⵜ ⴱⴻⵏ ⵃⴰⴷⴷⵓ',
      de: 'Ouarzazate / Ait Benhaddou',
      it: 'Ouarzazate / Ait Benhaddou',
      pt: 'Ouarzazate / Ait Benhaddou',
      zh: '瓦尔扎扎特 / 本哈杜',
      nl: 'Ouarzazate / Ait Benhaddou'
    },
    era: {
      ar: 'عصر القوافل التجارية والتراث الصحراوي',
      fr: 'Époque des caravanes & patrimoine saharien',
      en: 'Caravan Era & Saharan Heritage',
      es: 'Época de caravanas y patrimonio',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⵙⴻⴱⴱⴰⴱⵏ',
      de: 'Ära der Karawanen',
      it: 'Epoca delle carovane',
      pt: 'Era das caravanas',
      zh: '商队时代与撒哈拉遗产',
      nl: 'Tijdperk van karavanen'
    },
    title: {
      ar: 'قصر آيت بن حدو',
      fr: 'Ksar d’Aït Benhaddou',
      en: 'Ait Benhaddou Ksar',
      es: 'Ksar de Aït Benhaddou',
      tzm: 'ⵍⵇⵚⵕ ⵏ ⴰⵢⵜ ⴱⴻⵏ ⵃⴰⴷⴷⵓ',
      de: 'Ksar von Ait Benhaddou',
      it: 'Ksar di Ait Benhaddou',
      pt: 'Ksar de Ait Benhaddou',
      zh: '本哈杜筑垒村',
      nl: 'Ksar van Ait Benhaddou'
    },
    shortDescription: {
      ar: 'قرية محصنة طينية مدرجة ومصنفة ضمن التراث العالمي لليونسكو، تقف شاهدة على عبقرية البناء الصحراوي.',
      fr: 'Village fortifié en pisé classé à l’UNESCO, chef-d’œuvre d’architecture de terre.',
      en: 'A UNESCO World Heritage fortified earthen village, testifying to Saharan architectural brilliance.',
      es: 'Pueblo fortificado en adobe clasificado por la UNESCO.',
      tzm: 'ⴰⴷⵔⴰⵔ ⵏ ⴰⵢⵜ ⴱⴻⵏ ⵃⴰⴷⴷⵓ.',
      de: 'Ein von der UNESCO geschütztes befestigtes Lehmdorf.',
      it: 'Un ksar fortificato in terra cruda protetto dall’UNESCO.',
      pt: 'Um ksar fortificado em terra crua protegido pela UNESCO.',
      zh: '被联合国教科文组织列为世界遗产的夯土筑垒村。',
      nl: 'Een door UNESCO beschermd versterkt lemdorf.'
    },
    historicalSummary: {
      ar: 'يُعتبر قصر آيت بن حدو مثالاً حياً للعمارة الطينية في جنوب المغرب ومحطة رئيسية للقوافل التجارية نحو مراكش.',
      fr: 'Aït Benhaddou est un exemple exceptionnel d’architecture en pisé au sud du Maroc.',
      en: 'Ait Benhaddou is an exceptional example of earthen pisé architecture in southern Morocco and a key trans-Saharan caravan stop.',
      es: 'Ait Benhaddou es un ejemplo excepcional de arquitectura de tapial.',
      tzm: 'ⴰⵢⵜ ⴱⴻⵏ ⵃⴰⴷⴷⵓ ⵉⴳⴰ ⴰⵎⴷⵢⴰ.',
      de: 'Ait Benhaddou ist ein außergewöhnliches Beispiel für Lehmarchitektur.',
      it: 'Ait Benhaddou è un esempio eccezionale di architettura in terra cruda.',
      pt: 'Ait Benhaddou é um exemplo excecional de arquitetura em terra crua.',
      zh: '本哈杜村是摩洛哥南部夯土建筑的杰出代表，也是横跨撒哈拉商队的重要驿站。',
      nl: 'Ait Benhaddou is een uitzonderlijk voorbeeld van leemarchitectuur.'
    },
    humanStory: {
      name: {
        ar: 'حمد أوحمو (حارس القصر)',
        fr: 'Hamid Ouhamou (Gardien du Ksar)',
        en: 'Hamid Ouhamou (Ksar Guardian)',
        es: 'Hamid Ouhamou',
        tzm: 'ⵃⴰⵎⵉⴷ ⵓⵃⵎⵓ',
        de: 'Hamid Ouhamou',
        it: 'Hamid Ouhamou',
        pt: 'Hamid Ouhamou',
        zh: '哈米德·乌哈穆（城堡守护者）',
        nl: 'Hamid Ouhamou'
      },
      role: {
        ar: 'حامي التراث الواحي والطيني',
        fr: 'Protecteur du patrimoine oasien',
        en: 'Protector of Oasis Heritage',
        es: 'Protector del patrimonio',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ',
        de: 'Schützer des Oasenerbes',
        it: 'Protettore del patrimonio',
        pt: 'Protetor do patrimônio',
        zh: '绿洲遗产保护者',
        nl: 'Beschermer van erfgoed'
      },
      story: {
        ar: 'وُلد حمد داخل أسوار القصر الطينية، وما زال يعلم الأجيال كيف تحافظ تقنيات الطين والتبن على برودة المباني صيفاً.',
        fr: 'Né entre les murs, Hamid transmet l’art de bâtir en terre crue.',
        en: 'Born within the earthen walls, Hamid teaches how raw clay and straw naturally insulate homes.',
        es: 'Nacido entre los muros, Hamid transmite el arte de construir.',
        tzm: 'ⵉⵍⵓⵍ ⵃⴰⵎⵉⴷ ⴷⴳ ⵉⵖⵔⵎⵏ.',
        de: 'Geboren in den Lehmwänden, gibt Hamid das Wissen weiter.',
        it: 'Nato tra le mura, Hamid tramanda l’arte.',
        pt: 'Nascido entre as paredes, Hamid transmite a arte.',
        zh: '哈米德出生在夯土墙内，致力于传授天然黏土与麦秆的建筑绝热智慧。',
        nl: 'Geboren binnen de muren, draagt Hamid de bouwkunde over.'
      },
      quote: {
        ar: '"الطين ليس تراباً عادياً، إنه روح الأرض التي تحضننا في رحلة الزمن."',
        fr: '« La terre crue n’est pas de la simple poussière, c’est l’âme qui nous abrite. »',
        en: '"Raw earth is not mere dirt, it is the sheltering soul of our ancestors."',
        es: '« La tierra cruda es el alma que nos abrita. »',
        tzm: '« ⴰⴽⴰⵍ ⵓⵔ ⵉⴳⵉ ⴰⵥⵕⵓ. »',
        de: '„Roh-Erde ist die Seele, die uns abritiert.“',
        it: '« La terra cruda è l’anima che ci protegge. »',
        pt: '« A terra crua é a alma que nos protege. »',
        zh: '“生土绝非普通的尘土，它是庇护我们的祖先之魂。”',
        nl: '„Rauwe aarde is de ziel die ons beschermt.“'
      }
    },
    culturalTip: {
      ar: 'استمتع بالتسلق نحو أعلى القصر مع التمتع بإطلالة بانورامية ساحرة على الواحة ونهر أونلا.',
      fr: 'Montez jusqu’au sommet du ksar pour admirer une vue panoramique.',
      en: 'Climb to the top of the ksar for a breathtaking panoramic view of the oasis.',
      es: 'Sube hasta la cima del ksar.',
      tzm: 'ⴰⴷ ⴰⵡⴹⴻⵖ ⵖⵔ ⵓⴼⵍⵍⴰ.',
      de: 'Steigen Sie auf den Gipfel.',
      it: 'Salite in cima al ksar.',
      pt: 'Suba ao topo do ksar.',
      zh: '登顶城堡，饱览绿洲与山谷的壮丽全景。',
      nl: 'Klim naar de top van de ksar.'
    },
    worldCupCity: false,
    coordinates: { lat: 31.047, lng: -7.129 },
    imageUrl: 'https://images.unsplash.com/photo-1549893072-4563e536932e?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'يبعد قصر آيت بن حدو نحو 30 كم عن مدينة ورزازات عبر الطريق الوطنية. يمكن الوصول إليه بسيارة أجرة.',
      fr: 'Situé à 30 km d’Ouarzazate par la route. Accessible en taxi.',
      en: 'Located 30 km from Ouarzazate. Easily accessible by grand taxi.',
      es: 'Situado a 30 km de Uarzazate.',
      tzm: 'ⵏⵏⵉⴳ ⵡⴰⵔⵣⴰⵣⴰⵜ.',
      de: 'Ca. 30 km von Ouarzazate entfernt.',
      it: 'Situato a 30 km da Ouarzazate.',
      pt: 'Localizado a 30 km de Ouarzazate.',
      zh: '距离瓦尔扎扎特约30公里，可乘大出租车前往。',
      nl: 'Gelegen op 30 km van Ouarzazate.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق لاسايبد آيت بن حدو',
          fr: 'Lueurs d’Ouarzazate Hotel',
          en: 'Dar El Haja Kasbah',
          es: 'Dar El Haja',
          tzm: 'ⴼⵓⵏⴷⵓ⵰',
          de: 'Dar El Haja',
          it: 'Dar El Haja',
          pt: 'Dar El Haja',
          zh: '达尔哈贾城堡酒店',
          nl: 'Dar El Haja'
        },
        description: {
          ar: 'إقامة ساحرة مطلة مباشرة على القصر الطيني التاريخي.',
          fr: 'Chambre avec vue imprenable sur le ksar.',
          en: 'Charming lodge with direct views of the ancient earthen fortress.',
          es: 'Alojamiento con vistas.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Charmante Lodge mit Blick.',
          it: 'Lodge con vista.',
          pt: 'Lodge com vista.',
          zh: '迷人的度假小屋，可直接眺望古代生土城堡。',
          nl: 'Charmante lodge met uitzicht.'
        },
        rating: 4.6,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم القصبة التقليدي',
          fr: 'Restaurant Kasbah',
          en: 'Kasbah Restaurant',
          es: 'Restaurante Kasbah',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Kasbah Restaurant',
          it: 'Ristorante Kasbah',
          pt: 'Restaurante Kasbah',
          zh: '城堡传统餐厅',
          nl: 'Kasbah Restaurant'
        },
        description: {
          ar: 'أطباق البربر والكسكس الصحراوي الأصيل.',
          fr: 'Cuisine berbère et couscous saharien.',
          en: 'Traditional Berber cuisine and authentic Saharan couscous.',
          es: 'Cocina bereber.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Berber-Küche.',
          it: 'Cucina berbera.',
          pt: 'Culinária berbere.',
          zh: '传统柏柏尔美食与正宗撒哈拉库斯库斯。',
          nl: 'Traditionele Berbertuin.'
        },
        rating: 4.5,
        priceRange: '$',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'OUA-05',
      title: {
        ar: 'ختم قصر آيت بن حدو',
        fr: 'Cachet d’Aït Benhaddou',
        en: 'Ait Benhaddou Stamp',
        es: 'Sello de Aït Benhaddou',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⴰⵢⵜ ⴱⴻⵏ ⵃⴰⴷⴷⵓ',
        de: 'Ait-Benhaddou-Stempel',
        it: 'Timbro di Ait Benhaddou',
        pt: 'Selo de Ait Benhaddou',
        zh: '本哈杜印章',
        nl: 'Ait Benhaddou Zegel'
      },
      description: {
        ar: 'شاهد على عبقرية عمارة القصور والواحات.',
        fr: 'Témoin du génie des ksour et oasis.',
        en: 'Witness to oasis and earthen architecture genius.',
        es: 'Testigo del genio.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵜⵥⵓⵕⵉ.',
        de: 'Zeuge des Genies.',
        it: 'Testimone del genio.',
        pt: 'Testemunha do gênio.',
        zh: '见证绿洲与生土建筑天才的历史印记。',
        nl: 'Getuige van genie.'
      }
    },
    quizQuestions: [
      {
        id: 'ait-q1',
        targetMode: 'all',
        question: {
          ar: 'ما هي المادة الأساسية في بناء قصر آيت بن حدو؟',
          fr: 'Quel est le matériau principal à Aït Benhaddou ?',
          en: 'What is the primary construction material of Ait Benhaddou?',
          es: '¿Cuál es el material principal?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⴰⵙⴰⵙ?',
          de: 'Was ist das Hauptbaumaterial?',
          it: 'Qual è il materiale principale?',
          pt: 'Qual é o principal material?',
          zh: '本哈杜村的主要建筑材料是什么？',
          nl: 'Wat is het belangrijkste bouwmateriaal?'
        },
        options: [
          {
            ar: 'الطين المدكوك (التابوت / Pisé)',
            fr: 'Le pisé (terre crue)',
            en: 'Rammed earth (Pisé)',
            es: 'Tapial',
            tzm: 'ⵡⴰⴽⴰⵍ',
            de: 'Stampflehm (Pisé)',
            it: 'Terra cruda (pisé)',
            pt: 'Terra batida (pisé)',
            zh: '夯土（生土）',
            nl: 'Stampaleem (pisé)'
          },
          {
            ar: 'الحديد والزجاج',
            fr: 'L’acier et le verre',
            en: 'Steel and glass',
            es: 'Acero y vidrio',
            tzm: 'ⵓⵙⵙⴰⵏ',
            de: 'Stahl und Glas',
            it: 'Acciaio e vetro',
            pt: 'Aço e vidro',
            zh: '钢与玻璃',
            nl: 'Staal en glas'
          },
          {
            ar: 'الرخام الإيطالي',
            fr: 'Le marbre',
            en: 'Marble',
            es: 'Mármol',
            tzm: 'ⵎⴰⵕⵎⵕ',
            de: 'Marmor',
            it: 'Marmo',
            pt: 'Mármore',
            zh: '大理石',
            nl: 'Marmer'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تعتمد عمارة القصور الجنوبية على الطين والتبن لقدرتها الفائقة على العزل الحراري.',
          fr: 'L’architecture oasienne repose sur le pisé pour sa résistance thermique.',
          en: 'Oasis architecture relies on pisé for its thermal resilience and beauty.',
          es: 'La arquitectura oasiana se basa en el tapial.',
          tzm: 'ⵜⵓⵚⴽⴰ ⵜⵙⵙⵏ ⵡⴰⴽⴰⵍ.',
          de: 'Die Oasenarchitektur basiert auf Stampflehm.',
          it: 'L’architettura si basa sul pisé.',
          pt: 'A arquitetura baseia-se no pisé.',
          zh: '绿洲建筑依赖夯土来提供出色的绝热性能。',
          nl: 'Oase-architectuur vertrouwt op stampaleem.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'بناء البرج الطيني الصحراوي',
        fr: 'Construction de la tour de pisé',
        en: 'Earthen Tower Reconstruction',
        es: 'Construcción de torre de tapial',
        tzm: 'ⴰⵙⵙⵖⵉ ⵏ ⵜⵓⵔ',
        de: 'Lehm-Turm Rekonstruktion',
        it: 'Ricostruzione torre in pisé',
        pt: 'Reconstrução da torre de pisé',
        zh: '夯土瞭望塔重建',
        nl: 'Lemen toren reconstructie'
      },
      description: {
        ar: 'ساعد في تركيب كتل الطين والأبراج الدفاعية لحماية القصر.',
        fr: 'Aidez à assembler les blocs de terre et les tours.',
        en: 'Help assemble the earthen blocks and defensive towers of the ksar.',
        es: 'Ayuda a ensamblar bloques de tierra.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Helfen Sie beim Zusammenbau.',
        it: 'Aiuta ad assemblare i blocchi.',
        pt: 'Ajude a montar os blocos.',
        zh: '协助组装生土块与防御塔楼。',
        nl: 'Help bij het monteren van de blokken.'
      },
      instructions: {
        ar: 'رتب الطبقات الطينية بالتسلسل الصحيح لبناء البرج المحصن.',
        fr: 'Organisez les couches de terre dans l’ordre.',
        en: 'Arrange the earthen layers in order to fortify the tower.',
        es: 'Organiza las capas de tierra.',
        tzm: 'ⵙⵙⵓⴷⵙ ⵜⵉⵙⵙⵉⵏ.',
        de: 'Ordnen Sie die Lehmschichten an.',
        it: 'Disponi gli strati.',
        pt: 'Organize as camadas.',
        zh: '按顺序排列土层以加固塔楼。',
        nl: 'Rangschik de lemen lagen.'
      },
      successMessage: {
        ar: 'رائع! لقد أتقنت فن العمارة الترابية العريقة.',
        fr: 'Magnifique ! Vous maîtrisez l’art ancestral.',
        en: 'Wonderful! You mastered ancestral earthen architecture.',
        es: '¡Magnífico! Dominas el arte ancestral.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Wunderbar! Sie haben die Architektur gemeistert.',
        it: 'Meraviglioso! Hai padroneggiato l’arte.',
        pt: 'Maravilhoso! Você dominou a arte.',
        zh: '太奇妙了！你精通了古老的生土建筑艺术。',
        nl: 'Prachtig! Je beheerst de voorouderlijke architectuur.'
      }
    },
    badgeColor: 'orange'
  },
  {
    id: 'hassan_rabat',
    city: {
      ar: 'الرباط العاصمة (مدينة كأس العالم 2030)',
      fr: 'Rabat (Capitale & Ville hôte CDM 2030)',
      en: 'Rabat (Capital & 2030 World Cup Host)',
      es: 'Rabat (Capital y Sede Mundial 2030)',
      tzm: 'ⵕⵕⴱⴰⵟ',
      de: 'Rabat (Hauptstadt & WM 2030)',
      it: 'Rabat (Capitale e Sede Mondiali 2030)',
      pt: 'Rabat (Capital e Sede da Copa 2030)',
      zh: '拉巴特（首都与2030世界杯主办城市）',
      nl: 'Rabat (Hoofdstad & WK 2030 Speelstad)'
    },
    era: {
      ar: 'العصر الموحدي (القرن 12 م) ومحطة كبرى لكأس العالم 2030',
      fr: 'Époque Almohade (XIIe siècle) & Ville hôte CDM 2030',
      en: 'Almohad Era (12th c.) & 2030 FIFA World Cup Host City',
      es: 'Época Almohade (siglo XII) y Sede Mundial 2030',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⵎⵓⵃⴷⵉⵢⵏ',
      de: 'Almohaden-Ära (12. Jh.) & WM 2030',
      it: 'Epoca Almohade (XII sec.) e Sede Mondiali 2030',
      pt: 'Era Almóada (século XII) e Sede da Copa 2030',
      zh: '阿尔穆哈德王朝（12世纪）与2030年世界杯主办城市',
      nl: 'Almohaden-tijdperk (12e eeuw) & WK 2030 Speelstad'
    },
    title: {
      ar: 'صومعة حسان ومحمد الخامس',
      fr: 'Tour Hassan et Mausolée Mohammed V',
      en: 'Tour Hassan & Mohammed V Mausoleum',
      es: 'Torre Hasán y Mausoleo Mohammed V',
      tzm: 'ⵜⵓⵔ ⵃⴰⵙⴰⵏ ⴷ ⵓⵙⵎⴹⵍ',
      de: 'Tour Hassan & Mausoleum',
      it: 'Tour Hassan e Mausoleo',
      pt: 'Tour Hassan e Mausoléu',
      zh: '哈桑塔与穆罕默德五世陵墓',
      nl: 'Tour Hassan & Mausoleum'
    },
    shortDescription: {
      ar: 'صومعة شامخة غير مكتملة تعكس طموح الموحدين، وتجاور ضريحاً ملكياً تحفة في فن النقش.',
      fr: 'Minaret inachevé témoignant de l’ambition almohade, voisinant un mausolée royal.',
      en: 'An unfinished soaring minaret reflecting Almohad ambition, adjacent to a stunning royal mausoleum.',
      es: 'Minarete inacabado junto a un impresionante mausoleo.',
      tzm: 'ⵜⵓⵔ ⵃⴰⵙⴰⵏ ⴷⴳ ⵕⵕⴱⴰⵟ.',
      de: 'Ein unvollendetes Minarett neben einem königlichen Mausoleum.',
      it: 'Un minareto incompleto accanto a uno straordinario mausoleo.',
      pt: 'Um minarete incompleto adjacente a um impressionante mausoléu.',
      zh: '一座未竟的巍峨宣礼塔，毗邻一座精美绝伦的皇家陵墓。',
      nl: 'Een onvoltooide minaret naast een prachtig koninklijk mausoleum.'
    },
    historicalSummary: {
      ar: 'بدأ بناء صومعة حسان سنة 1195م في عهد السلطان يعقوب المنصور لتكون أكبر مسجد في العالم الإسلامي.',
      fr: 'Érigée à partir de 1195 par le sultan Yaâقoub al-Mansour pour être la plus grande mosquée.',
      en: 'Started in 1195 by Sultan Yaqub al-Mansour to be the Islamic world’s largest mosque.',
      es: 'Iniciada en 1195 por el sultán Yaqub al-Mansour.',
      tzm: 'ⵜⵓⵙⵙⵉ ⵜⵓⵔ ⵃⴰⵙⴰⵏ ⴳ 1195.',
      de: '1195 von Sultan Yaqub al-Mansour begonnen.',
      it: 'Iniziata nel 1195 dal sultano Yaqub al-Mansour.',
      pt: 'Iniciada em 1195 pelo sultão Yaqub al-Mansour.',
      zh: '由苏丹雅库布·曼苏尔于1195年下令兴建，本意是建成伊斯兰世界最大的清真寺。',
      nl: 'Gestart in 1195 door sultan Yaqub al-Mansour.'
    },
    humanStory: {
      name: {
        ar: 'الدكتورة نزهة العلوي (باحثة تاريخية)',
        fr: 'Dr. Nezha Alami (Archéologue)',
        en: 'Dr. Nezha Alami (Archaeologist)',
        es: 'Dra. Nezha Alami',
        tzm: 'ⵎⴰⵙⵙⴰ ⵏⴻⵣⵀⴰ',
        de: 'Dr. Nezha Alami',
        it: 'Dott.ssa Nezha Alami',
        pt: 'Dra. Nezha Alami',
        zh: '内扎·阿拉米博士（考古学家）',
        nl: 'Dr. Nezha Alami'
      },
      role: {
        ar: 'مؤرخة العصور الوسيطة بالمغرب',
        fr: 'Historienne du Moyen Âge marocain',
        en: 'Moroccan Medieval Historian',
        es: 'Historiadora',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ',
        de: 'Historikerin',
        it: 'Storica',
        pt: 'Historiadora',
        zh: '中世纪历史学家',
        nl: 'Historica'
      },
      story: {
        ar: 'تكرس نزهة أبحاثها لتوثيق تفاصيل العمارة الموحدية، شاركة الطلاب والزوار كيف تروي صومعة حسان قصص الهمة البشرية.',
        fr: 'Nezha consacre ses recherches à l’architecture almohade.',
        en: 'Nezha dedicates her research to Almohad architecture, showing how Tour Hassan embodies creative boldness.',
        es: 'Nezha dedica sus investigaciones.',
        tzm: 'ⵜⴻⵙⵙⵏ ⵏⴻⵣⵀⴰ.',
        de: 'Nezha widmet ihre Forschungen.',
        it: 'Nezha dedica le sue ricerche.',
        pt: 'Nezha dedica sua pesquisa.',
        zh: '内扎致力于记录阿尔穆哈德建筑，展示哈桑塔如何体现创造性的大胆构思。',
        nl: 'Nezha wijdt haar onderzoek.'
      },
      quote: {
        ar: '"حتى في عدم اكتمالها، تظل صومعة حسان رمزاً للإتقان والأصناف المعمارية."',
        fr: '« Même inachevée, la Tour Hassan reste le symbole d’une ambition. »',
        en: '"Even in its uncompleted state, Tour Hassan remains a symbol of unmatched ambition."',
        es: '« Incluso inconclusa, la Tour Hassan sigue siendo símbolo. »',
        tzm: '« ⵜⵓⵔ ⵃⴰⵙⴰⵏ ⵜⴳⴰ ⵜⴰⵎⴰⵜⴰⵔⵜ. »',
        de: '„Selbst unvollendet bleibt die Tour Hassan ein Symbol.“',
        it: '« Anche incompleta, la Tour Hassan resta un simbolo. »',
        pt: '« Mesmo incompleta, la Tour Hassan continua a ser um símbolo. »',
        zh: '“即使历经未竟之憾，哈桑塔依然是无与伦比的艺术抱负的象征。”',
        nl: '„Zelfs onvoltooid blijft de Tour Hassan een symbool.“'
      }
    },
    culturalTip: {
      ar: 'الرباط مدينة الأنوار وعاصمة ثقافية تسحر زوارها بحدائق الأندلس وقصبة الوداية.',
      fr: 'Rabat, ville lumières et capitale culturelle. Visitez les Jardins Andalous.',
      en: 'Rabat, City of Lights and cultural capital, enchants visitors with Andalusian Gardens and the Kasbah.',
      es: 'Rabat, Ciudad de las Luces.',
      tzm: 'ⵕⵕⴱⴰⵟ ⵜⴰⵎⴰⵏⴰⵖⵜ.',
      de: 'Rabat, Stadt der Lichter.',
      it: 'Rabat, Città delle Luci.',
      pt: 'Rabat, Cidade das Luzes.',
      zh: '拉巴特作为灯光之城与文化之都，以安达卢西亚花园与乌达雅堡令人倾倒。',
      nl: 'Rabat, Stad van het Licht.'
    },
    worldCupCity: true,
    coordinates: { lat: 34.0256, lng: -6.8228 },
    imageUrl: 'https://images.unsplash.com/photo-1578592277440-e69a944296eb?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'تقع صومعة حسان في وسط الرباط قرب ضفة نهر أبي رقراق. يمكن الوصول إليها بسهولة عبر الترامواي.',
      fr: 'Située au centre de Rabat, près du Bouregreg. Accessible en tramway.',
      en: 'Located in central Rabat near the Bouregreg river. Easily accessible via tramway.',
      es: 'Situada en el centro de Rabat.',
      tzm: 'ⵏⵏⵉⴳ ⵕⵕⴱⴰⵟ.',
      de: 'Im Zentrum von Rabat.',
      it: 'Situata nel centro di Rabat.',
      pt: 'Localizada no centro de Rabat.',
      zh: '位于拉巴特市中心布雷格雷格河畔，可乘有轨电车轻松抵达。',
      nl: 'Gelegen in het centrum van Rabat.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق صوفي وائد الرباط',
          fr: 'Sofitel Rabat Jardin des Roses',
          en: 'Sofitel Rabat Jardin des Roses',
          es: 'Sofitel Rabat',
          tzm: 'ⵙⵓⴼⵉⵜⵍ',
          de: 'Sofitel Rabat',
          it: 'Sofitel Rabat',
          pt: 'Sofitel Rabat',
          zh: '拉巴特玫瑰花园索菲特酒店',
          nl: 'Sofitel Rabat'
        },
        description: {
          ar: 'منتجع فاخر وسط الحدائق الفسيحة بالعاصمة.',
          fr: 'Hôtel de luxe entouré de jardins andalous.',
          en: 'Luxury hotel surrounded by magnificent gardens in the capital.',
          es: 'Hotel de lujo.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Luxushotel in Gärten.',
          it: 'Hotel di lusso nei giardini.',
          pt: 'Hotel de luxo nos jardins.',
          zh: '坐落于首都宏伟花园中的豪华酒店。',
          nl: 'Luxe hotel in tuinen.'
        },
        rating: 4.8,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم القصبة العتيق',
          fr: 'Le Dhow Rabat',
          en: 'Le Dhow Restaurant',
          es: 'Le Dhow',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Le Dhow',
          it: 'Le Dhow',
          pt: 'Le Dhow',
          zh: '迪奥船上餐厅',
          nl: 'Le Dhow'
        },
        description: {
          ar: 'مطعم عائم على ضفة نهر أبي رقراق بإطلالة ساحرة.',
          fr: 'Restaurant flottant sur le Bouregreg.',
          en: 'Floating restaurant on the Bouregreg river with panoramic views.',
          es: 'Restaurante flotante.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Schwimmendes Restaurant.',
          it: 'Ristorante galleggiante.',
          pt: 'Restaurante flutuante.',
          zh: '位于布雷格雷格河上的特色浮船餐厅，坐享全景。',
          nl: 'Drijvend restaurant.'
        },
        rating: 4.6,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'RAB-06',
      title: {
        ar: 'ختم الرباط العاصمة وكأس العالم 2030',
        fr: 'Cachet de Rabat & CDM 2030',
        en: 'Rabat Capital & 2030 World Cup Stamp',
        es: 'Sello de Rabat Capital y Mundial 2030',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵕⵕⴱⴰⵟ',
        de: 'Rabat Hauptstadt & WM 2030 Stempel',
        it: 'Timbro di Rabat Capitale e Mondiali 2030',
        pt: 'Selo de Rabat Capital e Copa 2030',
        zh: '拉巴特首都与2030世界杯印章',
        nl: 'Rabat Hoofdstad & WK 2030 Zegel'
      },
      description: {
        ar: 'رمز الأصالة، التاريخ، والدبلوماسية ومستقبل المونديال بالرباط.',
        fr: 'Symbole d’authenticité, d’histoire et de diplomatie à Rabat.',
        en: 'Symbol of authenticity, history, and diplomacy on the Bouregreg banks.',
        es: 'Símbolo de autenticidad e historia.',
        tzm: 'ⵜⴰⵎⴰⵜⴰⵔⵜ ⵏ ⵕⵕⴱⴰⵟ.',
        de: 'Symbol von Authentizität und Geschichte.',
        it: 'Simbolo di autenticità e storia.',
        pt: 'Simbolo de autenticidade e história.',
        zh: '拉巴特汇聚历史、文化与外交风范的象征。',
        nl: 'Symbool van authenticiteit en geschiedenis.'
      }
    },
    quizQuestions: [
      {
        id: 'rab-q1',
        targetMode: 'all',
        question: {
          ar: 'من هو السلطان الذي أمر ببناء صومعة حسان بالرباط؟',
          fr: 'Quel sultan a ordonné la construction de la Tour Hassan ?',
          en: 'Which sultan ordered the construction of Tour Hassan?',
          es: '¿Qué sultán ordenó la construcción de la Tour Hassan?',
          tzm: 'ⵎⴰⵏⵉ ⵉⵙⵙⵏⵜⴰⵏ ⵜⵓⵔ ⵃⴰⵙⴰⵏ?',
          de: 'Welcher Sultan ordnete den Bau an?',
          it: 'Quale sultano ordinò la costruzione?',
          pt: 'Qual sultão ordenou a construção?',
          zh: '哪位苏丹下令修建哈桑塔？',
          nl: 'Welke sultan gaf opdracht tot de bouw?'
        },
        options: [
          {
            ar: 'السلطان يعقوب المنصور الموحدي',
            fr: 'Le sultan Yaâقoub al-Mansour',
            en: 'Sultan Yaqub al-Mansour',
            es: 'El sultán Yaqub al-Mansur',
            tzm: 'ⵢⵄⵇⵓⴱ ⵍⵎⵏⵚⵓⵕ',
            de: 'Sultan Yaqub al-Mansur',
            it: 'Il sultano Yaqub al-Mansour',
            pt: 'O sultão Yaqub al-Mansour',
            zh: '苏丹雅库布·曼苏尔',
            nl: 'Sultan Yaqub al-Mansour'
          },
          {
            ar: 'الملك محمد الخامس',
            fr: 'Le roi Mohammed V',
            en: 'King Mohammed V',
            es: 'El rey Mohammed V',
            tzm: 'ⵎⵓⵃⵎⵎⴷ 5',
            de: 'König Mohammed V.',
            it: 'Re Mohammed V',
            pt: 'Rei Mohammed V',
            zh: '穆罕默德五世国王',
            nl: 'Koning Mohammed V'
          },
          {
            ar: 'السلطان مولاي إسماعيل',
            fr: 'Le sultan Moulay Ismaïl',
            en: 'Sultan Moulay Ismail',
            es: 'El sultán Moulay Ismail',
            tzm: 'ⵎⵓⵍⴰⵢ ⵉⵙⵎⴰⵄⵉⵍ',
            de: 'Sultan Moulay Ismail',
            it: 'Il sultano Moulay Ismail',
            pt: 'Sultan Moulay Ismail',
            zh: '苏丹穆莱·伊斯梅尔',
            nl: 'Sultan Moulay Ismail'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'أمر يعقوب المنصور ببناء صومعة حسان لتكون جزءاً من أكبر مسجد في عصره.',
          fr: 'Yaâقoub al-Mansour a lancé ce projet pharaonique à la fin du XIIe siècle.',
          en: 'Yaqub al-Mansour launched this monumental project in the late 12th century.',
          es: 'Yaqub al-Mansur lanzó este proyecto.',
          tzm: 'ⵢⵄⵇⵓⴱ ⵍⵎⵏⵚⵓⵕ ⵉⵙⵙⵏⵜⴰ.',
          de: 'Yaqub al-Mansur startete dieses Projekt.',
          it: 'Yaqub al-Mansour lanciò questo progetto.',
          pt: 'Yaqub al-Mansour lançou este projeto.',
          zh: '雅库布·曼苏尔在12世纪末启动了这一宏伟项目。',
          nl: 'Yaqub al-Mansour lanceerde dit project.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'موازنة الأعمدة الحجرية بصومعة حسان',
        fr: 'Alignement des colonnes de la Tour Hassan',
        en: 'Tour Hassan Column Alignment',
        es: 'Alineación de columnas',
        tzm: 'ⴰⵙⵙⵓⴷⵙ ⵏ ⵜⵓⵙⵙⵉⵏ',
        de: 'Säulen-Ausrichtung',
        it: 'Allineamento colonne',
        pt: 'Alinhamento de colunas',
        zh: '哈桑塔石柱对齐挑战',
        nl: 'Kolomuitlijning'
      },
      description: {
        ar: 'قم بترتيب الأعمدة الحجرية والزخارف الموحدية وفق التناظر المعماري الأصيل.',
        fr: 'Alignez les colonnes de pierre selon les règles de l’art.',
        en: 'Align stone columns and Almohad motifs according to authentic symmetry.',
        es: 'Alinea las columnas de piedra según la simetría.',
        tzm: 'ⵙⵙⵓⴷⵙ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Richten Sie die Steinsäulen aus.',
        it: 'Allinea le colonne in pietra.',
        pt: 'Alinhe as colunas de pedra.',
        zh: '按照正宗对称法则对齐石柱与纹样。',
        nl: 'Lijn de stenen kolommen uit.'
      },
      instructions: {
        ar: 'انقر على الأعمدة لضبط زوايا التناظر في الساحة الأثرية.',
        fr: 'Cliquez sur les colonnes pour ajuster les angles de symétrie.',
        en: 'Click on columns to adjust symmetry angles in the historic plaza.',
        es: 'Haz clic en las columnas.',
        tzm: 'ⵙⵙⴽⵏ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Klicken Sie auf die Säulen.',
        it: 'Clicca sulle colonne.',
        pt: 'Clique nas colunas.',
        zh: '点击石柱以调整对称角度。',
        nl: 'Klik op de kolommen.'
      },
      successMessage: {
        ar: 'ممتاز! لقد استعدت هندسة الموحدين العريقة بكل دقة.',
        fr: 'Parfait ! Vous avez restitué la splendeur architecturale.',
        en: 'Perfect! You successfully restored authentic Almohad architecture.',
        es: '¡Perfecto! Has restaurado la arquitectura.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Perfekt! Sie haben die Architektur wiederhergestellt.',
        it: 'Perfetto! Hai restaurato l’architettura.',
        pt: 'Perfeito! Você restaurou a arquitetura.',
        zh: '完美！你成功恢复了正宗的阿尔穆哈德建筑。',
        nl: 'Perfect! Je hebt de architectuur hersteld.'
      }
    },
    badgeColor: 'indigo'
  },
  {
    id: 'bahia_palace',
    city: {
      ar: 'مراكش الحمراء',
      fr: 'Marrakech',
      en: 'Marrakech',
      es: 'Marrakech',
      tzm: 'ⵎⵕⵕⴰⴽⵛ',
      de: 'Marrakesch',
      it: 'Marrakech',
      pt: 'Marraquexe',
      zh: '马拉喀什',
      nl: 'Marrakesch'
    },
    era: {
      ar: 'العصر العلوي (القرن 19 م)',
      fr: 'Époque Alaouite (XIXe siècle)',
      en: 'Alaouite Era (19th c.)',
      es: 'Época Alauí (siglo XIX)',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⵍⵄⴰⵡⵉⵢⵏ',
      de: 'Alaouiten-Ära (19. Jh.)',
      it: 'Epoca Alaouita (XIX sec.)',
      pt: 'Era Alaouita (século XIX)',
      zh: '阿拉维王朝（19世纪）',
      nl: 'Alaouitische Tijdperk (19e eeuw)'
    },
    title: {
      ar: 'قصر الباهية (روائع العمارة والزخرفة المغربية)',
      fr: 'Palais de la Bahia (Chef-d’œuvre d’art andalou-marocain)',
      en: 'Bahia Palace (Masterpiece of Moroccan Architecture)',
      es: 'Palacio de la Bahía',
      tzm: 'ⵍⵇⵚⵕ ⵏ ⵍⴱⴰⵀⵢⴰ',
      de: 'Bahia-Palast',
      it: 'Palazzo della Bahia',
      pt: 'Palácio da Bahia',
      zh: '巴西亚宫（摩洛哥宫殿建筑与木雕艺术杰作）',
      nl: 'Bahia-paleis'
    },
    shortDescription: {
      ar: 'قصر فخم شاسع يعج بالحدائق الغناء والأسقف الخشبية المزخرفة بالنقوش المذهبة والزليج.',
      fr: 'Somptueux palais aux jardins luxuriants et plafonds en bois peint et sculpté.',
      en: 'A sprawling 19th-century palace featuring breathtaking courtyards, painted wooden ceilings, and intricate zellige tilework.',
      es: 'Palacio suntuoso con patios y techos de madera tallada.',
      tzm: 'ⵍⵇⵚⵕ ⴰⵎⵇⵔⴰⵏ ⵏ ⵎⵕⵕⴰⴽⵛ.',
      de: 'Ein prächtiger Palast mit üppigen Gärten.',
      it: 'Un sontuoso palazzo con cortili.',
      pt: 'Um suntuoso palácio com pátios.',
      zh: '一座宏伟的19世纪宫殿，拥有惊艳的庭院、彩绘木质天花板。',
      nl: 'Een somptueus paleis met weelderige tuinen.'
    },
    historicalSummary: {
      ar: 'بُني قصر الباهية في أواخر القرن التاسع عشر بتوجيه من الصدر الأعظم سي أحمد بن موسى (با حماد). استغرق بناؤه سنوات طويلة ليعكس أروع فنون العمارة.',
      fr: 'Construit à la fin du XIXe siècle par le grand vizir Ba Ahmed.',
      en: 'Built in the late 19th century by Grand Vizier Ba Ahmed, Bahia Palace was designed to be the greatest palace of its time.',
      es: 'Construido a finales del siglo XIX por el gran vizir Ba Ahmed.',
      tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⵍⴱⴰⵀⵢⴰ.',
      de: 'Erbaut im späten 19. Jahrhundert vom Großwesir.',
      it: 'Costruito alla fine del XIX secolo.',
      pt: 'Construído no final do século XIX.',
      zh: '由大维齐尔巴·艾哈迈德于19世纪后期主持修建，汇聚了当时最顶级的伊斯兰装饰艺术。',
      nl: 'Gebouwd in de late 19e eeuw door grootvizier Ba Ahmed.'
    },
    humanStory: {
      name: {
        ar: 'المعلم بوبكر (مهندس وزخاريف القصر)',
        fr: 'Maâlem Boubker (Maître artisan décorateur)',
        en: 'Maalem Boubker (Master Decorator)',
        es: 'Maestro Boubker',
        tzm: 'ⴰⵎⵄⵍⵍⵎ ⴱⵓⴱⴽⴰⵔ',
        de: 'Maalem Boubker',
        it: 'Maestro Boubker',
        pt: 'Maestro Boubker',
        zh: '布巴克尔大师（宫殿装饰大师）',
        nl: 'Maester Boubker'
      },
      role: {
        ar: 'خبير النقش على الخشب الأرزي والجبس',
        fr: 'Maître du cèdre sculpté et du stuc',
        en: 'Master of Carved Cedar and Stucco Art',
        es: 'Maestro de la madera tallada',
        tzm: 'ⵏⵏⵇⵇⴰⵛ',
        de: 'Meister der Holzschnitzkunst',
        it: 'Maestro del legno intagliato',
        pt: 'Mestre da madeira esculpida',
        zh: '雪松木雕与石膏浮雕艺术大师',
        nl: 'Meester in houtsnijwerk'
      },
      story: {
        ar: 'أمضى المعلم بوبكر ومئات الحرفيين سنوات طويلة في رسم وزخرفة أسقف غرف القصر بألوان طبيعية.',
        fr: 'Boubker et des centaines d’artisans ont passé des années à peindre les plafonds.',
        en: 'Boubker and hundreds of master artisans spent years painting cedarwood ceilings.',
        es: 'Boubker y artesanos pasaron años pintando los techos.',
        tzm: 'ⵉⵙⵙⵏ ⴱⵓⴱⴽⴰⵔ.',
        de: 'Boubker und Handwerker bemalten die Decken.',
        it: 'Boubker e artigiani dipinsero i soffitti.',
        pt: 'Boubker e artesãos pintaram os tetos.',
        zh: '布巴克尔与数百名工匠花费数年时间绘制了木质天花板。',
        nl: 'Boubker en ambachtslieden schilderden de plafonds.'
      },
      quote: {
        ar: '"الجمال ليس غاية في حد ذاته، بل هو انعكاس لصفاء الروح وسكينة النفس."',
        fr: '« La beauté est le reflet de la sérénité de l’âme. »',
        en: '"True beauty is not merely decorative; it is the physical reflection of inner serenity."',
        es: '« La verdadera belleza es el reflejo de la serenidad. »',
        tzm: '« ⵜⴰⵥⵓⵕⵉ ⵜⴳⴰ ⵜⵉⴼⴰⵡⵜ. »',
        de: '„Wahre Schönheit ist das Spiegelbild der inneren Ruhe.“',
        it: '« La vera bellezza è il riflesso della serenità interiore. »',
        pt: '« A verdadeira beleza é o reflexo da serenidade interior. »',
        zh: '“真正的美不仅是装饰，更是内心的宁静在大地上的物理映射。”',
        nl: '„Wahre Schönheit ist die weerspiegeling van innerlijke rust.“'
      }
    },
    culturalTip: {
      ar: 'تأمل روعة الأسقف الخشبية المطلية في الجناح الكبير وساحة الحريم.',
      fr: 'Admirez les superbes plafonds peints de la grande cour.',
      en: 'Take your time admiring the painted cedar ceilings in the grand courtyard.',
      es: 'Admira los techos pintados del gran patio.',
      tzm: 'ⵥⵕ ⵉⵙⴼⵓⴽⵍⵏ.',
      de: 'Bewundern Sie die bemalten Zedernholzdecken.',
      it: 'Ammira i superbi soffitti dipinti.',
      pt: 'Admire os tetos pintados.',
      zh: '静静驻足欣赏大庭院中绘有精美图案的雪松木天花板。',
      nl: 'Bewonder de prachtig geschilderde plafonds.'
    },
    worldCupCity: true,
    coordinates: { lat: 31.6219, lng: -7.9811 },
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'يقع قصر الباهية في حي الملاح بالمدينة العتيقة بمراكش. يمكن الوصول إليه سيراً على الأقدام من ساحة جامع الفنا.',
      fr: 'Situé dans le quartier Mellah de la médina de Marrakech. Accessible à pied.',
      en: 'Located in the Mellah district of Marrakech medina. Easily accessible on foot from Jemaa el-Fnaa.',
      es: 'Situado en el barrio de Mellah.',
      tzm: 'ⵏⵏⵉⴳ ⵎⵕⵕⴰⴽⵛ.',
      de: 'Im Viertel Mellah der Medina von Marrakesch gelegen.',
      it: 'Situato nel quartiere Mellah della medina di Marrakech.',
      pt: 'Localizado no bairro Mellah da medina de Marraquexe.',
      zh: '位于马拉喀什老城梅拉h区，从杰玛艾尔纳广场步行即可到达。',
      nl: 'Gelegen in de Mellah-wijk van de medina van Marrakesch.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'رياض صوفيا مراكش',
          fr: 'Riad Palais Bahia',
          en: 'Riad Bahia Palace',
          es: 'Riad Bahia',
          tzm: 'ⵔⵢⴰⴹ',
          de: 'Riad Bahia',
          it: 'Riad Bahia',
          pt: 'Riad Bahia',
          zh: '巴西亚宫庭院酒店',
          nl: 'Riad Bahia'
        },
        description: {
          ar: 'إقامة فاخرة قرب القصر بأجواء مغربية تقليدية.',
          fr: 'Hébergement de charme près du palais.',
          en: 'Charming boutique riad stay steps from Bahia Palace.',
          es: 'Alojamiento con encanto.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Charmantes Riad.',
          it: 'Riad di charme.',
          pt: 'Riad de charme.',
          zh: '靠近巴西亚宫的迷人精品庭院酒店。',
          nl: 'Charmant boetiekhotel.'
        },
        rating: 4.8,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم الأقواس الملكية',
          fr: 'Restaurant Les Arceaux',
          en: 'Les Arceaux Marrakech',
          es: 'Restaurante Les Arceaux',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Restaurant Les Arceaux',
          it: 'Ristorante Les Arceaux',
          pt: 'Restaurante Les Arceaux',
          zh: '阿尔索斯传统餐厅',
          nl: 'Restaurant Les Arceaux'
        },
        description: {
          ar: 'مأكولات مغربية وأطباق مشوية فاخرة.',
          fr: 'Cuisine marocaine et grillades.',
          en: 'Fine Moroccan cuisine and grilled specialties in a lush patio.',
          es: 'Cocina marroquí.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Marokkanische Küche.',
          it: 'Cucina marocchina.',
          pt: 'Culinária marroquina.',
          zh: '在庭院中品尝精美摩洛哥菜肴与烧烤。',
          nl: 'Marokkaanse keuken.'
        },
        rating: 4.7,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'BAH-07',
      title: {
        ar: 'ختم قصر الباهية التاريخي',
        fr: 'Cachet du Palais de la Bahia',
        en: 'Bahia Palace Stamp',
        es: 'Sello del Palacio de la Bahía',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵍⴱⴰⵀⵢⴰ',
        de: 'Bahia-Palast Stempel',
        it: 'Timbro di Palazzo Bahia',
        pt: 'Selo do Palácio da Bahia',
        zh: '巴西亚宫印章',
        nl: 'Bahia-paleis Zegel'
      },
      description: {
        ar: 'شاهد على بديع فنون الزخرفة المعمارية والقصور الملكية بمراكش.',
        fr: 'Témoin des arts décoratifs et des palais somptueux de Marrakech.',
        en: 'Witness to exquisite decorative arts and royal palaces of Marrakech.',
        es: 'Testigo de las artes decorativas.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵜⵥⵓⵕⵉ.',
        de: 'Zeuge der dekorativen Künste.',
        it: 'Testimone delle arti decorative.',
        pt: 'Testemunha das artes decorativas.',
        zh: '见证马拉喀什精致装饰艺术与皇家宫殿的历史印记。',
        nl: 'Getuige van decoratieve kunsten.'
      }
    },
    quizQuestions: [
      {
        id: 'bah-q1',
        targetMode: 'all',
        question: {
          ar: 'ماذا تعني كلمة "الباهية" في اسم قصر الباهية بمراكش؟',
          fr: 'Que signifie le mot "Bahia" dans le nom du palais ?',
          en: 'What does the word "Bahia" mean in the name of Bahia Palace?',
          es: '¿Qué significa la palabra "Bahía"?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⴰⵎⴰⵏⵉ ⵏ ⵍⴱⴰⵀⵢⴰ?',
          de: 'Was bedeutet das Wort „Bahia“?',
          it: 'Cosa significa la parola "Bahia"?',
          pt: 'O que significa a palavra "Bahia"?',
          zh: '巴西亚宫名字中的“巴西亚”是什么意思？',
          nl: 'Wat betekent het woord "Bahia"?'
        },
        options: [
          {
            ar: 'المتألقة أو البهية والجميلة',
            fr: 'La Brillante ou la Radieuse',
            en: 'The Brilliant or the Radiant',
            es: 'La Brillante o Radiante',
            tzm: 'ⵜⴰⴼⴰⵡⵜ',
            de: 'Die Brillante oder Strahlende',
            it: 'La Brillante o Radiosa',
            pt: 'A Brilhante ou Radiante',
            zh: '光辉灿烂与美丽',
            nl: 'De Briljante of Stralende'
          },
          {
            ar: 'القلعة المحصنة',
            fr: 'La citadelle fortifiée',
            en: 'The fortified citadel',
            es: 'La ciudadela',
            tzm: 'ⵉⵖⵔⵎ',
            de: 'Die Festung',
            it: 'La cittadella',
            pt: 'A cidadela',
            zh: '坚固城堡',
            nl: 'De citadel'
          },
          {
            ar: 'بوابة الصحراء',
            fr: 'La porte du désert',
            en: 'The desert gateway',
            es: 'La puerta del desierto',
            tzm: 'ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵜⵉⵏⵉⵔⵉ',
            de: 'Das Wüstentor',
            it: 'La porta del deserto',
            pt: 'A porta do deserto',
            zh: '沙漠之门',
            nl: 'De woestijnpoort'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تُعنى "الباهية" بالمتألقة أو البهية والجميلة، وهو اسم على مسمى لما يحتويه القصر من زخارف مذهلة.',
          fr: '"Bahia" signifie la Brillante ou la Radieuse.',
          en: '"Bahia" translates to "The Brilliant" or "Radiant", reflecting its breathtaking architectural splendor.',
          es: '"Bahia" significa la Brillante.',
          tzm: 'ⵍⴱⴰⵀⵢⴰ ⵜⴳⴰ ⵜⴰⴼⴰⵡⵜ.',
          de: '„Bahia“ bedeutet die Brillante.',
          it: '"Bahia" significa la Brillante.',
          pt: '"Bahia" significa a Brilhante.',
          zh: '“巴西亚”意为光辉灿烂或美丽，完美反映了其惊人的建筑辉煌。',
          nl: '"Bahia" betekent de Briljante.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'تركيب الفسيفساء والأسقف الخشبية لقصر الباهية',
        fr: 'Assemblage des mosaïques et plafonds peints',
        en: 'Bahia Palace Mosaic & Cedar Ceiling Assembly',
        es: 'Ensamblaje de mosaicos y techos',
        tzm: 'ⴰⵙⵙⵖⵉ ⵏ ⵍⴱⴰⵀⵢⴰ',
        de: 'Mosaik & Decken-Montage',
        it: 'Assemblaggio mosaici e soffitti',
        pt: 'Montagem de mosaicos e tetos',
        zh: '巴西亚宫马赛克与雪松木天花板拼装',
        nl: 'Mozaïek & plafond montage'
      },
      description: {
        ar: 'قم بتنسيق قطع الزليج والزخارف النباتية الخشبية لإعادة إحياء رونق قصر الباهية في 3D.',
        fr: 'Agencer les motifs floraux et zelliges pour restaurer l’éclat du palais en 3D.',
        en: 'Arrange the floral motifs and geometric zellige tiles to restore the palace’s brilliance in 3D.',
        es: 'Organiza los motivos florales en 3D.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⵜⵉⴳⵣⵎⵉⵏ 3D.',
        de: 'Ordnen Sie die floralen Motive in 3D an.',
        it: 'Disponi i motivi floreali in 3D.',
        pt: 'Organize os motivos florais em 3D.',
        zh: '在3D中排列花卉纹样与几何瓷砖，重现宫殿辉煌。',
        nl: 'Rangschik de motieven in 3D.'
      },
      instructions: {
        ar: 'رتب الأجزاء الزخرفية بدقة لتكتمل لوحة السقف الخشبي الأندلسي.',
        fr: 'Disposez les éléments décoratifs pour parachever le plafond andalou.',
        en: 'Place decorative elements precisely to complete the Andalusian wooden ceiling.',
        es: 'Coloca los elementos decorativos.',
        tzm: 'ⵙⵙⵓⴷⵙ ⵜⵉⴳⵣⵎⵉⵏ.',
        de: 'Platzieren Sie die Dekorelemente.',
        it: 'Posiziona gli elementi.',
        pt: 'Coloque os elementos.',
        zh: '精确放置装饰构件，完成安达卢西亚木质天花板。',
        nl: 'Plaats de elementen nauwkeurig.'
      },
      successMessage: {
        ar: 'أبدعت! لقد أعدت إحياء روعة وعظمة قصر الباهية.',
        fr: 'Brillant ! Vous avez ressuscité la splendeur du palais de la Bahia.',
        en: 'Brilliant! You resurrected the timeless splendor of Bahia Palace.',
        es: '¡Brillante! Has resucitado el esplendor.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Brillant! Sie haben die Pracht wiederbelebt.',
        it: 'Brillante! Hai risuscitato lo splendore.',
        pt: 'Brilhante! Você ressuscitou o esplendor.',
        zh: '太出色了！你成功重现了巴西亚宫的永恒辉煌。',
        nl: 'Briljant! Je hebt de pracht doen herleven.'
      }
    },
    badgeColor: 'amber'
  },
  {
    id: 'chefchaouen',
    city: {
      ar: 'شفشاون الزرقاء (جوهرة الريف)',
      fr: 'Chefchaouen (La Perle Bleue du Rif)',
      en: 'Chefchaouen (The Blue Pearl of the Rif)',
      es: 'Chauen (La Perla Azul del Rif)',
      tzm: 'ⵜⵛⴻⴼⵛⴰⵡⴻⵏ',
      de: 'Chefchaouen (Die Blaue Perle)',
      it: 'Chefchaouen (La Perla Blu)',
      pt: 'Chefchaouen (A Pérola Azul)',
      zh: '舍夫沙万（里夫山的蓝色明珠）',
      nl: 'Chefchaouen (De Blauwe Parel)'
    },
    era: {
      ar: 'التأسيس الأندلسي (القرن 15 م)',
      fr: 'Fondation Andalouse (XVe siècle)',
      en: 'Andalusian Foundation (15th c.)',
      es: 'Fundación Andalusa (siglo XV)',
      tzm: 'ⵜⴰⵙⵓⵜ 15',
      de: 'Andalusische Gründung (15. Jh.)',
      it: 'Fondazione Andalusa (XV sec.)',
      pt: 'Fundação Andalusa (século XV)',
      zh: '安达卢西亚建城时期（15世纪）',
      nl: 'Andalusische Stichting (15e eeuw)'
    },
    title: {
      ar: 'مدينة شفشاون العتيقة والقصبة الأندلسية',
      fr: 'Médina de Chefchaouen & Kasbah',
      en: 'Chefchaouen Blue Medina & Kasbah',
      es: 'Medina Azul de Chauen y Kasbah',
      tzm: 'ⵎⴷⵉⵏⴰ ⵏ ⵛⴻⴼⵛⴰⵡⴻⵏ',
      de: 'Blaue Medina von Chefchaouen & Kasbah',
      it: 'Medina Blu di Chefchaouen e Kasbah',
      pt: 'Medina Azul de Chefchaouen e Kasbah',
      zh: '舍夫沙万蓝色老城与城堡',
      nl: 'Blauwe Medina van Chefchaouen & Kasbah'
    },
    shortDescription: {
      ar: 'مدينة ساحرة متدرجة على سفوح جبال الريف، تتميز بأزقتها المرسومة بدرجات اللون الأزرق الفيروزي.',
      fr: 'Ville pittoresque nichée dans les montagnes du Rif, aux ruelles lavées de bleu.',
      en: 'A picturesque mountain town nestled in the Rif mountains, renowned for its striking blue-washed alleys.',
      es: 'Pueblo pintoresco en las montañas del Rif.',
      tzm: 'ⵜⴰⵎⴷⵉⵏⵜ ⵜⴰⵎⵇⵔⴰⵏⵜ ⵏ ⵛⴻⴼⵛⴰⵡⴻⵏ.',
      de: 'Eine malerische Bergstadt im Rif-Gebirge.',
      it: 'Una pittoresca cittadina di montagna nel Rif.',
      pt: 'Uma pitoresca cidade nas montanhas do Rif.',
      zh: '坐落于里夫山脉中的如画小镇，以蓝色的街巷与安达卢西亚风情闻名。',
      nl: 'Een schilderachtig berstadje in het Rif-gebergte.'
    },
    historicalSummary: {
      ar: 'تأسست شفشاون سنة 1471 ميلادية على يد مولاي علي بن رشيد كقلعة محصنة لمجابهة الاستعمار البرتغالي.',
      fr: 'Fondée en 1471 par Moulay Ali ben Rachid comme base militaire contre les Portugais.',
      en: 'Founded in 1471 by Moulay Ali ben Rachid as a stronghold against Portuguese incursions.',
      es: 'Fundada en 1471 por Moulay Ali ben Rachid.',
      tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⵛⴻⴼⵛⴰⵡⴻⵏ ⴳ 1471.',
      de: '1471 von Moulay Ali ben Rachid als Festung gegründet.',
      it: 'Fondata nel 1471 da Moulay Ali ben Rachid.',
      pt: 'Fundada em 1471 por Moulay Ali ben Rachid.',
      zh: '由穆莱·阿里·本·拉希德于1471年建立。',
      nl: 'Gesticht in 1471 door Moulay Ali ben Rachid.'
    },
    humanStory: {
      name: {
        ar: 'عائشة الأندلسية (حارسة التراث)',
        fr: 'Aïcha Al-Andalusi (Gardienne des traditions)',
        en: 'Aicha Al-Andalusi (Guardian of Rif Heritage)',
        es: 'Aicha Al-Andalusi',
        tzm: 'ⵄⴰⵢⵛⴰ',
        de: 'Aicha Al-Andalusi',
        it: 'Aicha Al-Andalusi',
        pt: 'Aicha Al-Andalusi',
        zh: '阿伊莎·安达卢西（传统守护者）',
        nl: 'Aicha Al-Andalusi'
      },
      role: {
        ar: 'فنانة وصانعة نسيج تقليدي شفشاوني',
        fr: 'Artisane tisseuse de couvertures traditionnelles',
        en: 'Traditional Weaver & Rif Artisan',
        es: 'Artesana tejedora',
        tzm: 'ⵜⴰⵎⵙⵙⵓⴼⵖⵜ',
        de: 'Traditionelle Weberin',
        it: 'Tessitrice tradizionale',
        pt: 'Tecelã tradicional',
        zh: '传统织布工与里夫山脉手工艺人',
        nl: 'Traditionele weefster'
      },
      story: {
        ar: 'تورث عائشة أسرار النسيج اليدوي الصوفي بألوانه الزاهية للأجيال الشابة.',
        fr: 'Aïcha transmet l’art du tissage de la laine aux jeunes générations.',
        en: 'Aicha passes down the intricate art of wool weaving and vibrant blanket-making to youth.',
        es: 'Aicha transmite el arte del tejido.',
        tzm: 'ⵜⴻⵙⵙⵏ ⵄⴰⵢⵛⴰ.',
        de: 'Aicha gibt die Webkunst an die Jugend weiter.',
        it: 'Aicha tramanda l’arte.',
        pt: 'Aicha transmite a arte.',
        zh: '阿伊莎将精湛的羊毛织造技艺传授给年轻一代。',
        nl: 'Aicha draagt de kunst over.'
      },
      quote: {
        ar: '"اللون الأزرق في شفشاون يعكس صفاء السماء ونقاء مياه نبع راس الماء."',
        fr: '« Le bleu de Chefchaouen reflète la sérénité du ciel. »',
        en: '"The calming blue hues of Chefchaouen mirror the serene Rif skies."',
        es: '« El azul de Chauen refleja la serenidad. »',
        tzm: '« ⴰⵣⴻⴳⵣⴰⵡ ⵏ ⵛⴻⴼⵛⴰⵡⴻⵏ. »',
        de: '„Das Blau von Chefchaouen spiegelt die Gelassenheit.“',
        it: '« Il blu di Chefchaouen riflette la serenità. »',
        pt: '« O azul de Chefchaouen reflete a serenidade. »',
        zh: '“舍夫沙万的蓝色映射出天空的宁静。”',
        nl: '„Het blauw van Chefchaouen weerspiegelt de sereniteit.“'
      }
    },
    culturalTip: {
      ar: 'قم بزيارة نبع راس الماء في أطراف المدينة واستمتع بشرب الماء العذب.',
      fr: 'Visitez la source de Ras El Maa pour écouter le murmure de l’eau.',
      en: 'Visit the Ras El Maa waterfall on the edge of the medina to enjoy cool mountain spring water.',
      es: 'Visita la cascada de Ras El Maa.',
      tzm: 'ⵥⵕ ⵔⴰⵙ ⵍⵎⴰ.',
      de: 'Besuchen Sie die Quelle von Ras El Maa.',
      it: 'Visita la sorgente di Ras El Maa.',
      pt: 'Visite a nascente de Ras El Maa.',
      zh: '参观老城边缘的拉斯埃尔马清泉。',
      nl: 'Bezoek de bron van Ras El Maa.'
    },
    worldCupCity: false,
    coordinates: { lat: 35.1688, lng: -5.2636 },
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'تقع شفشاون في شمال المغرب بين طنجة وتطوان. يمكن الوصول إليها عبر حافلات النقل الوطنية.',
      fr: 'Située dans le Rif, accessible en bus ou grand taxi depuis Tanger.',
      en: 'Located in the Rif mountains, easily reachable via national buses or grand taxis from Tangier.',
      es: 'Situada en el Rif, accesible en autobús.',
      tzm: 'ⵏⵏⵉⴳ ⵛⴻⴼⵛⴰⵡⴻⵏ.',
      de: 'Im Rif-Gebirge gelegen.',
      it: 'Situata nel Rif.',
      pt: 'Localizada no Rif.',
      zh: '位于里夫山脉中，可从丹吉尔乘坐长途客车抵达。',
      nl: 'Gelegen in het Rif-gebergte.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق بارادور شفشاون',
          fr: 'Parador de Chefchaouen',
          en: 'Parador Chefchaouen',
          es: 'Parador',
          tzm: 'ⴼⵓⵏⴷⵓ⵰',
          de: 'Parador',
          it: 'Parador',
          pt: 'Parador',
          zh: '舍夫沙万帕拉多尔酒店',
          nl: 'Parador'
        },
        description: {
          ar: 'فندق مريح بإطلالة بانورامية على المدينة الزرقاء.',
          fr: 'Hôtel confortable avec vue panoramique.',
          en: 'Comfortable hotel with panoramic views over the blue medina.',
          es: 'Hotel con vistas.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Komfortables Hotel mit Blick.',
          it: 'Hotel con vista.',
          pt: 'Hotel com vista.',
          zh: '俯瞰蓝色老城全景的舒适酒店。',
          nl: 'Comfortabel hotel.'
        },
        rating: 4.6,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم ألاسكا التقليدي',
          fr: 'Restaurant Aladdin Chefchaouen',
          en: 'Aladdin Restaurant Chefchaouen',
          es: 'Aladdin',
          tzm: 'ⵎⵓⵟⴰⵄⵉⵎ',
          de: 'Aladdin',
          it: 'Aladdin',
          pt: 'Aladdin',
          zh: '阿拉丁景观餐厅',
          nl: 'Aladdin'
        },
        description: {
          ar: 'إطلالة ساحرة على ساحة وطاء الحمام ومأكولات شمالية.',
          fr: 'Vue superbe sur la place Outa el Hammam.',
          en: 'Overlooking Outa el Hammam square with authentic Rif cuisine.',
          es: 'Vistas a la plaza.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Blick auf den Hauptplatz.',
          it: 'Vista sulla piazza.',
          pt: 'Vista para a praça.',
          zh: '俯瞰乌塔哈曼广场，供应正宗里夫山地美食。',
          nl: 'Uitzicht op het plein.'
        },
        rating: 4.7,
        priceRange: '$',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'CHF-08',
      title: {
        ar: 'ختم شفشاون الزرقاء',
        fr: 'Cachet de Chefchaouen',
        en: 'Chefchaouen Blue Pearl Stamp',
        es: 'Sello de Chefchaouen',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵛⴻⴼⵛⴰⵡⴻⵏ',
        de: 'Chefchaouen-Stempel',
        it: 'Timbro di Chefchaouen',
        pt: 'Selo de Chefchaouen',
        zh: '舍夫沙万印章',
        nl: 'Chefchaouen Zegel'
      },
      description: {
        ar: 'شاهد على سحر الجبال والأزقة الزرقاء الأندلسية.',
        fr: 'Témoin du charme des montagnes et des ruelles bleues.',
        en: 'Witness to mountain magic and Andalusian blue alleys.',
        es: 'Testigo del encanto.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵜⵥⵓⵕⵉ.',
        de: 'Zeuge des Zaubers.',
        it: 'Testimone del fascino.',
        pt: 'Testemunha do encanto.',
        zh: '见证高山魔力与安达卢西亚蓝色街巷的历史印记。',
        nl: 'Getuige van de magie.'
      }
    },
    quizQuestions: [
      {
        id: 'chf-q1',
        targetMode: 'all',
        question: {
          ar: 'ما الذي تشتهر به مدينة شفشاون المغربية عالمياً؟',
          fr: 'Par quoi Chefchaouen est-elle mondialement connue ?',
          en: 'What is Chefchaouen globally renowned for?',
          es: '¿Por qué es famosa Chefchaouen?',
          tzm: 'ⵎⴰ ⴰⴷ ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⵛⴻⴼⵛⴰⵡⴻⵏ?',
          de: 'Wofür ist Chefchaouen weltberühmt?',
          it: 'Per cosa è famosa Chefchaouen?',
          pt: 'Por que Chefchaouen é famosa?',
          zh: '舍夫沙万闻名世界的特色是什么？',
          nl: 'Waar staat Chefchaouen wereldwijd bekend om?'
        },
        options: [
          {
            ar: 'أزقتها المرسومة بدرجات اللون الأزرق الفيروزي الساحر',
            fr: 'Ses ruelles lavées de superbes nuances de bleu',
            en: 'Its striking blue-washed alleys and houses',
            es: 'Sus callejuelas azules',
            tzm: 'ⴰⵣⴻⴳⵣⴰⵡ ⵏ ⵉⵖⵔⵎⵏ',
            de: 'Ihre blau getünchten Gassen',
            it: 'I suoi vicoli azzurri',
            pt: 'Suas vielas azuis',
            zh: '迷人的蓝色浸染街巷与房屋',
            nl: 'Haar blauwe steegjes'
          },
          {
            ar: 'وجود أكبر ميناء نفطي',
            fr: 'Un grand port pétrolier',
            en: 'A massive oil port',
            es: 'Un puerto petrolero',
            tzm: 'ⴰⵙⵙⵉⵙⵉ',
            de: 'Ein Ölhafen',
            it: 'Un porto petrolifero',
            pt: 'Um porto petrolífero',
            zh: '大型石油港口',
            nl: 'Een oliehaven'
          },
          {
            ar: 'كونها مدينة تحت سطح البحر',
            fr: 'Une cité sous-marine',
            en: 'An underwater city',
            es: 'Una ciudad submarina',
            tzm: 'ⵜⴰⵎⴷⵉⵏⵜ ⴷⴷⴰⵡ ⵢⵉⵍⵍ',
            de: 'Eine Unterwasserstadt',
            it: 'Una città sottomarina',
            pt: 'Uma cidade submarina',
            zh: '海底城市',
            nl: 'Een onderwaterstad'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تُعرف شفشاون عالمياً بـ "الجوهرة الزرقاء" لجمال أزقتها وجدرانها.',
          fr: 'Chefchaouen est surnommée la Perle Bleue.',
          en: 'Chefchaouen is nicknamed the Blue Pearl due to its mesmerizing blue-washed medina.',
          es: 'Chauen es conocida como la Perle Azul.',
          tzm: 'ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⵙ ⵓⵣⴻⴳⵣⴰⵡ.',
          de: 'Chefchaouen wird die Blaue Perle genannt.',
          it: 'Chefchaouen è soprannominata la Perla Blu.',
          pt: 'Chefchaouen é apelidada de Pérola Azul.',
          zh: '舍夫沙万因其迷人的蓝色老城而被昵称为“蓝色明珠”。',
          nl: 'Chefchaouen wordt de Blauwe Parel genoemd.'
        }
      }
    ],
    threeDChallenge: {
      type: 'era_transform',
      title: {
        ar: 'تناغم الألوان والزخارف الأندلسية بشفشاون',
        fr: 'Harmonie des couleurs et décors andalous',
        en: 'Chefchaouen Blue Harmony & Andalusian Motif Explorer',
        es: 'Armonía azul',
        tzm: 'ⵜⴰⵙⵏⵙⵉⵜ ⵏ ⵓⵣⴻⴳⵣⴰⵡ',
        de: 'Blaue Harmonie',
        it: 'Armonia blu',
        pt: 'Harmonia azul',
        zh: '舍夫沙万蓝色和谐与安达卢西亚纹样探索',
        nl: 'Blauwe harmonie'
      },
      description: {
        ar: 'استكشف التفاعل البصري بين درجات الأزرق الفيروزي والعمارة الأندلسية في مشهد تفاعلي.',
        fr: 'Explorez l’interaction visuelle entre le bleu et l’architecture andalouse.',
        en: 'Explore the visual interplay of azure blue hues and Andalusian architecture in a 3D scene.',
        es: 'Explora la interacción visual.',
        tzm: 'ⵙⵙⴽⵏ ⵜⵉⵥⵕⵉ 3D.',
        de: 'Erkunden Sie das Zusammenspiel in 3D.',
        it: 'Esplora l’interazione in 3D.',
        pt: 'Explore a interação em 3D.',
        zh: '在3D场景中探索湛蓝色彩与安达卢西亚建筑的视觉交融。',
        nl: 'Verken de wisselwerking in 3D.'
      },
      instructions: {
        ar: 'قم بتلوين الأبواب والدرابزينات بالأزرق المتدرج لاستكمال جمال شفشاون.',
        fr: 'Appliquez les nuances de bleu sur les portes et fenêtres.',
        en: 'Apply azure blue gradients to wooden doors and railings to complete Chefchaouen.',
        es: 'Aplica degradados.',
        tzm: 'ⵙⵙⵉⵙⵏ ⵉⴱⵔⴰⴱⴻⵏ.',
        de: 'Wenden Sie blaue Farbverläufe an.',
        it: 'Applica sfumature.',
        pt: 'Aplique gradientes.',
        zh: '为木门与栏杆施加蓝色渐变。',
        nl: 'Breng blauwe verlooptinten aan.'
      },
      successMessage: {
        ar: 'رائع! لقد جسدت سحر وجمال الجوهرة الزرقاء بكل إتقان.',
        fr: 'Magnifique ! Vous avez capturé la magie de la Perle Bleue.',
        en: 'Wonderful! You successfully captured the serene magic of the Blue Pearl.',
        es: '¡Magnífico! Has capturado la magia.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Wunderbar! Sie haben die Magie eingefangen.',
        it: 'Meraviglioso! Hai catturato la magia.',
        pt: 'Maravilhoso! Você capturou a magia.',
        zh: '太奇妙了！你完美捕捉到了蓝色明珠的宁静魔力。',
        nl: 'Prachtig! Je hebt de magie vastgelegd.'
      }
    },
    badgeColor: 'cyan'
  },
  {
    id: 'udayas',
    city: {
      ar: 'الرباط العاصمة (مدينة كأس العالم 2030)',
      fr: 'Rabat (Kasbah des Oudaïas - CDM 2030)',
      en: 'Rabat (Kasbah of the Udayas - 2030 World Cup Host)',
      es: 'Rabat (Kasbah y Mundial 2030)',
      tzm: 'ⵕⵕⴱⴰⵟ',
      de: 'Rabat (Kasbah - WM 2030)',
      it: 'Rabat (Kasbah - Mondiali 2030)',
      pt: 'Rabat (Kasbah - Copa 2030)',
      zh: '拉巴特（乌达雅堡 - 2030世界杯主办城市）',
      nl: 'Rabat (Kasbah - WK 2030)'
    },
    era: {
      ar: 'العصر الموحدي والأندلسي (القرن 12 م)',
      fr: 'Époque Almohade & Andalouse (XIIe s.)',
      en: 'Almohad & Andalusian Era (12th c.)',
      es: 'Época Almohade y Andaluza (siglo XII)',
      tzm: 'ⵜⴰⵙⵓⵜ 12',
      de: 'Almohaden- & Andalusische Ära (12. Jh.)',
      it: 'Epoca Almohade e Andalusa (XII sec.)',
      pt: 'Era Almóada e Andalusa (século XII)',
      zh: '阿尔穆哈德与安达卢西亚时期（12世纪）',
      nl: 'Almohaden- & Andalusische Tijdperk (12e eeuw)'
    },
    title: {
      ar: 'قصبة الوداية والحدائق الأندلسية',
      fr: 'Kasbah des Oudaïas & Jardins Andalous',
      en: 'Kasbah of the Udayas & Andalusian Gardens',
      es: 'Kasbah de los Oudaias y Jardines Andaluces',
      tzm: 'ⵇⵙⴱⵜ ⵏ ⵓⴷⴰⵢⴰⵙ',
      de: 'Kasbah der Udayas & Andalusische Gärten',
      it: 'Kasbah degli Oudaïas e Giardini Andalusi',
      pt: 'Kasbah dos Udayas e Jardins Andaluzes',
      zh: '乌达雅堡与安达卢西亚花园',
      nl: 'Kasbah van de Udayas & Andalusische Tuinen'
    },
    shortDescription: {
      ar: 'حصن موحدي شامخ عند مصب نهر أبي رقراق، يتميز بأزقته الزرقاء والبيضاء وإطلالته الخلابة على المحيط.',
      fr: 'Forteresse almohade dominant l’embouchure du Bouregreg, aux ruelles bleues et blanches.',
      en: 'A formidable Almohad fortress overlooking the mouth of the Bouregreg River, featuring white-and-blue houses.',
      es: 'Fortaleza almohade que domina la desembocadura.',
      tzm: 'ⵜⵉⵖⵔⵎⵜ ⵏ ⵓⴷⴰⵢⴰⵙ.',
      de: 'Eine mächtige Almohaden-Festung.',
      it: 'Una formidabile fortezza almohade.',
      pt: 'Uma formidável fortaleza almóada.',
      zh: '一座俯瞰布雷格雷格河口的宏伟阿尔穆哈德要塞，拥有白蓝相间的民居。',
      nl: 'Een formidabele Almohaden-fortes.'
    },
    historicalSummary: {
      ar: 'تأسست قصبة الوداية في القرن الثاني عشر الميلادي في عهد الموحدين كقاعدة عسكرية لحملاتهم نحو الأندلس.',
      fr: 'Érigée au XIIe siècle par les Almohades comme base militaire.',
      en: 'Erected in the 12th century by the Almohads as a military ribat for campaigns into Iberia.',
      es: 'Erigida en el siglo XII por los almohades.',
      tzm: 'ⵜⴻⵜⵜⵓⵚⴽⴰ ⵇⵙⴱⵜ.',
      de: 'Im 12. Jahrhundert von den Almohaden erbaut.',
      it: 'Eretta nel XII secolo dagli Almohadi.',
      pt: 'Erguida no século XII pelos almóadas.',
      zh: '由阿尔穆哈德王朝于12世纪作为军事要塞建立。',
      nl: 'In de 12e eeuw gebouwd door de Almohaden.'
    },
    humanStory: {
      name: {
        ar: 'المهدي البقالي (فنان ومؤرخ محلي)',
        fr: 'Mehdi Bakkali (Artiste et historien local)',
        en: 'Mehdi Bakkali (Local Historian & Artist)',
        es: 'Mehdi Bakkali',
        tzm: 'ⵎⴻⵀⴷⵉ ⴱⴰⴽⴽⴰⵍⵉ',
        de: 'Mehdi Bakkali',
        it: 'Mehdi Bakkali',
        pt: 'Mehdi Bakkali',
        zh: '迈赫迪·巴卡利（当地历史学家与艺术家）',
        nl: 'Mehdi Bakkali'
      },
      role: {
        ar: 'حافظ تراث القصبة الأطلسية',
        fr: 'Conservateur du patrimoine de la Kasbah',
        en: 'Guardian of Kasbah Heritage',
        es: 'Guardián del patrimonio',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ',
        de: 'Hüter des Kasbah-Erbes',
        it: 'Custode del patrimonio',
        pt: 'Guardião do patrimônio',
        zh: '城堡遗产守护者',
        nl: 'Bewaker van erfgoed'
      },
      story: {
        ar: 'يكرس المهدي حياته لرسم مناظر القصبة وأزقتها، شارك الزوار حكايات البحارة الأندلسيين.',
        fr: 'Mehdi peint les ruelles de la Kasbah.',
        en: 'Mehdi captures the timeless alleys of the Kasbah on canvas while recounting stories of Andalusian sailors.',
        es: 'Mehdi pinta los callejones.',
        tzm: 'ⵢⴻⵙⵙⵓⴼⵖⴷ ⵎⴻⵀⴷⵉ.',
        de: 'Mehdi malt die Gassen der Kasbah.',
        it: 'Mehdi dipinge i vicoli.',
        pt: 'Mehdi pinta as vielas.',
        zh: '迈赫迪在画布上定格城堡永恒的街巷，向游客倾诉安达卢西亚水手的故事。',
        nl: 'Mehdi schildert de steegjes.'
      },
      quote: {
        ar: '"من أعلى جدران القصبة، يعانق نهر أبي رقراق أمواج الأطلسي في لقاء أبدي."',
        fr: '« Depuis les remparts, le Bouregreg embrasse l’Atlantique. »',
        en: '"From the ancient ramparts, the Bouregreg River embraces the Atlantic waves."',
        es: '« Desde las murallas, el río abraza el Atlántico. »',
        tzm: '« ⴰⵙⵉⴼ ⴷ ⵢⵉⵍⵍ. »',
        de: '„Von den Wällen aus umarmt der Fluss die Atlantikwellen.“',
        it: '« Dalle mura, il fiume abbraccia l’Oceano. »',
        pt: '« Das muralhas, o rio abraça o Oceano. »',
        zh: '“站在古老的城墙上，布雷格雷格河与大西洋的波涛紧紧相拥。”',
        nl: '„Vanaf de wallen omarmt de rivier de golven.“'
      }
    },
    culturalTip: {
      ar: 'استمتع بتناول الشاي بالنعناع التقليدي في مقهى الوداية الشهير المطل على المحيط الأطلسي.',
      fr: 'Dégustez un thé à la menthe au Café Maure face à l’océan.',
      en: 'Savor traditional Moroccan mint tea at the famous Moorish Café overlooking the Atlantic.',
      es: 'Toma té a la menthe en el Café Moro.',
      tzm: 'ⵙⵡⵉ ⴰⵜⴰⵢ.',
      de: 'Genießen Sie Minztee im Maurischen Café.',
      it: 'Gusta un tè alla menta al Caffè Moresco.',
      pt: 'Saboreie um chá de menta no Café Moure.',
      zh: '在俯瞰大西洋的著名摩尔咖啡馆享用传统的摩洛哥薄荷茶。',
      nl: 'Geniet van muntthee in het Moorse Café.'
    },
    worldCupCity: true,
    coordinates: { lat: 34.0322, lng: -6.8353 },
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'تقع قصبة الوداية شمال الرباط قرب الشاطئ. يمكن الوصول إليها مشياً من وسط المدينة.',
      fr: 'Située au nord de Rabat près de la plage. Accessible à pied depuis le centre.',
      en: 'Located in northern Rabat near the beach and medina. Easily reachable on foot.',
      es: 'Situada en el norte de Rabat.',
      tzm: 'ⵏⵏⵉⴳ ⵕⵕⴱⴰⵟ.',
      de: 'Im Norden von Rabat.',
      it: 'Situata nel nord di Rabat.',
      pt: 'Localizada no norte de Rabat.',
      zh: '位于拉巴特北部海滨与老城旁，步行即可轻松到达。',
      nl: 'Gelegen in het noorden van Rabat.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق إلكورن الوداية',
          fr: 'Dar Dar Rabat',
          en: 'Dar Dar Boutique Hotel',
          es: 'Dar Dar',
          tzm: 'ⵔⵢⴰⴹ',
          de: 'Dar Dar',
          it: 'Dar Dar',
          pt: 'Dar Dar',
          zh: '达尔达尔精品酒店',
          nl: 'Dar Dar'
        },
        description: {
          ar: 'إقامة أنيقة بإطلالة ساحرة على النهر والمحيط.',
          fr: 'Hébergement de charme avec vue sur le fleuve.',
          en: 'Charming boutique hotel with rooftop views over the river and ocean.',
          es: 'Alojamiento con encanto.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Charmantes Boutique-Hotel.',
          it: 'Hotel di charme.',
          pt: 'Hotel de charme.',
          zh: '迷人的精品酒店，屋顶可俯瞰河流与大洋全景。',
          nl: 'Charmant boetiekhotel.'
        },
        rating: 4.7,
        priceRange: '$$',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'cafe',
        name: {
          ar: 'مقهى الوداية التقليدي (المور)',
          fr: 'Café Maure des Oudaïas',
          en: 'Moorish Café Udayas',
          es: 'Café Moro',
          tzm: 'ⵎⴰⵇⵀⴰ',
          de: 'Maurisches Café',
          it: 'Caffè Moresco',
          pt: 'Café Moure',
          zh: '乌达雅摩尔咖啡馆',
          nl: 'Moorse Café'
        },
        description: {
          ar: 'أشهر مقهى تقليدي لتقديم الشاي بالنعناع والحلويات.',
          fr: 'Célèbre café traditionnel face à l’océan.',
          en: 'Legendary cliffside café serving mint tea and traditional pastries.',
          es: 'Famoso café con vistas.',
          tzm: 'ⴰⵙⵓⵏⵜ',
          de: 'Legendäres Café.',
          it: 'Celebre caffè.',
          pt: 'Famoso café.',
          zh: '传奇的悬崖咖啡馆，供应薄荷茶与传统甜点。',
          nl: 'Legendarisch café.'
        },
        rating: 4.9,
        priceRange: '$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'UDA-09',
      title: {
        ar: 'ختم قصبة الوداية التاريخي',
        fr: 'Cachet de la Kasbah des Oudaïas',
        en: 'Udayas Kasbah Stamp',
        es: 'Sello de la Kasbah de los Oudaias',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵓⴷⴰⵢⴰⵙ',
        de: 'Udayas-Kasbah Stempel',
        it: 'Timbro della Kasbah degli Oudaïas',
        pt: 'Selo da Kasbah dos Udayas',
        zh: '乌达雅堡印章',
        nl: 'Udayas Kasbah Zegel'
      },
      description: {
        ar: 'شاهد على عراقة الحصون الموحدية وجمال المحيط الأطلسي بالرباط.',
        fr: 'Témoin des forteresses almohades et de l’océan Atlantique.',
        en: 'Witness to Almohad fortifications and Atlantic beauty in Rabat.',
        es: 'Testigo de las fortificaciones.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵜⵥⵓⵕⵉ.',
        de: 'Zeuge der Befestigungen.',
        it: 'Testimone delle fortificazioni.',
        pt: 'Testemunha das fortificações.',
        zh: '见证拉巴特阿尔穆哈德要塞与大西洋壮丽美景的历史印记。',
        nl: 'Getuige van versterkingen.'
      }
    },
    quizQuestions: [
      {
        id: 'uda-q1',
        targetMode: 'all',
        question: {
          ar: 'على أي نهر تطل قصبة الوداية بالرباط؟',
          fr: 'Sur quel fleuve la Kasbah des Oudaïas donne-t-elle ?',
          en: 'Which river mouth does the Kasbah of the Udayas overlook?',
          es: '¿Sobre qué río se asienta la Kasbah?',
          tzm: 'ⵎⴰⵏⵉ ⵉⵙⵉⴼ ⵏ ⵓⴷⴰⵢⴰⵙ?',
          de: 'An welchem Fluss liegt die Kasbah?',
          it: 'Su quale fiume si affaccia la Kasbah?',
          pt: 'Sobre qual rio fica a Kasbah?',
          zh: '乌达雅堡俯瞰着哪一条河流的入海口？',
          nl: 'Welke rivier overziet de Kasbah?'
        },
        options: [
          {
            ar: 'نهر أبي رقراق',
            fr: 'Le fleuve Bouregreg',
            en: 'The Bouregreg River',
            es: 'El río Bu Regreg',
            tzm: 'ⴰⵙⵉⴼ ⵏ ⴱⵓⵔⴳⵔⴻⴳ',
            de: 'Der Bouregreg-Fluss',
            it: 'Il fiume Bouregreg',
            pt: 'O rio Bouregreg',
            zh: '布雷格雷格河',
            nl: 'De Bouregreg-rivier'
          },
          {
            ar: 'نهر أم الربيع',
            fr: 'Oum Er-Rbia',
            en: 'Oum Er-Rbia River',
            es: 'Oum Er-Rbia',
            tzm: 'ⵓⵎ ⵔⴱⵉⵄ',
            de: 'Oum Er-Rbia',
            it: 'Oum Er-Rbia',
            pt: 'Oum Er-Rbia',
            zh: '姆比亚河',
            nl: 'Oum Er-Rbia'
          },
          {
            ar: 'نهر سبو',
            fr: 'Oued Sebou',
            en: 'Sebou River',
            es: 'Río Sebou',
            tzm: 'ⵙⴻⴱⵓ',
            de: 'Sebou-Fluss',
            it: 'Fiume Sebou',
            pt: 'Rio Sebou',
            zh: '塞布河',
            nl: 'Sebou-rivier'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تطل قصبة الوداية بشموخ على مصب نهر أبي رقراق حيث يلتقي بالنهر والمحيط الأطلسي.',
          fr: 'La Kasbah domine l’embouchure majestueuse du Bouregreg.',
          en: 'The Kasbah overlooks the majestic Bouregreg River estuary where river meets ocean.',
          es: 'La Kasbah domina la desembocadura.',
          tzm: 'ⵜⵉⵖⵔⵎⵜ ⵜⴻⵜⵜⵉⵙⵉⴼ ⴰⵙⵉⴼ.',
          de: 'Die Kasbah dominiert die Mündung des Bouregreg.',
          it: 'La Kasbah domina la foce.',
          pt: 'A Kasbah domina a foz.',
          zh: '乌达雅堡雄伟地俯瞰着布雷格雷格河交汇于大西洋的壮丽入海口。',
          nl: 'De Kasbah overziet de monding.'
        }
      }
    ],
    threeDChallenge: {
      type: 'reconstruction',
      title: {
        ar: 'بناء وتنسيق أسوار وأبواب قصبة الوداية',
        fr: 'Reconstruction des remparts et portes des Oudaïas',
        en: 'Udayas Kasbah Ramparts & Gateway Assembly',
        es: 'Reconstrucción de murallas',
        tzm: 'ⴰⵙⵙⵖⵉ ⵏ ⵉⵖⵔⵎⵏ',
        de: 'Kasbah-Mauer & Tor Rekonstruktion',
        it: 'Ricostruzione mura e porte',
        pt: 'Reconstrução de muralhas',
        zh: '乌达雅堡城墙与城门拼装挑战',
        nl: 'Kasbah-muren & poort reconstructie'
      },
      description: {
        ar: 'قم بتركيب البوابة الموحدية الحجرية وترتيب الأسوار الدفاعية المطلة على المحيط في 3D.',
        fr: 'Assemblez la porte almohade monumentale et les remparts en 3D.',
        en: 'Assemble the monumental Almohad gateway and ocean-facing ramparts in an interactive 3D model.',
        es: 'Ensambla la puerta y murallas en 3D.',
        tzm: 'ⵙⵎⵓⵜⵜⵍ ⵜⵉⴳⵣⵎⵉⵏ 3D.',
        de: 'Montieren Sie das Tor und die Wälle in 3D.',
        it: 'Assembla la porta e le mura in 3D.',
        pt: 'Monte o portal e as muralhas em 3D.',
        zh: '在3D互动模型中拼装宏伟的阿尔穆哈德城门与防御城墙。',
        nl: 'Monteer de poort en wallen in 3D.'
      },
      instructions: {
        ar: 'اختر الأحجار الموحدية ورتبها بعناية لإكمال البوابة التاريخية.',
        fr: 'Sélectionnez les pierres almohades pour achever la porte.',
        en: 'Select the authentic Almohad stones and position them to complete the historic gateway.',
        es: 'Selecciona las piedras auténticas.',
        tzm: 'ⵙⵙⵓⴷⵙ ⵜⵉⵥⵕⴰ.',
        de: 'Wählen Sie die authentischen Steine.',
        it: 'Seleziona le pietre.',
        pt: 'Selecione as pedras.',
        zh: '选择正宗的阿尔穆哈德石材并精准定位，完成历史城门。',
        nl: 'Selecteer de authentieke stenen.'
      },
      successMessage: {
        ar: 'رائع! لقد أعدت بناء شموخ وأصالة قصبة الوداية الأطلسية.',
        fr: 'Magnifique ! Vous avez restauré la splendeur des Oudaïas.',
        en: 'Wonderful! You successfully restored the Atlantic majesty of the Udayas Kasbah.',
        es: '¡Magnífico! Has restaurado la majestad.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Wunderbar! Sie haben die Majestät wiederhergestellt.',
        it: 'Meraviglioso! Hai restaurato la maestosità.',
        pt: 'Maravilhoso! Você restaurou a majestade.',
        zh: '太奇妙了！你成功重现了乌达雅堡的大西洋雄伟风姿。',
        nl: 'Prachtig! Je hebt de majesteit hersteld.'
      }
    },
    badgeColor: 'sky'
  },
  {
    id: 'hercules_cave',
    city: {
      ar: 'طنجة العالية (بوابة إفريقيا وأوروبا - مدينة كأس العالم 2030)',
      fr: 'Tanger (Porte de l’Afrique & Ville hôte CDM 2030)',
      en: 'Tangier (Gateway to Africa & 2030 World Cup Host)',
      es: 'Tánger (Puerta de África y Sede Mundial 2030)',
      tzm: 'ⵜⴰⵏⵊⴰ',
      de: 'Tanger (Tor zu Afrika & WM 2030)',
      it: 'Tangeri (Porta dell’Africa e Sede Mondiali 2030)',
      pt: 'Tânger (Porta da África e Sede da Copa 2030)',
      zh: '丹吉尔（非洲与欧洲之门 - 2030世界杯主办城市）',
      nl: 'Tanger (Poort naar Afrika & WK 2030 Speelstad)'
    },
    era: {
      ar: 'العصور الأساطير التاريخية والفينيقية ومحطة المونديال 2030',
      fr: 'Époque Mythologique & Phénicienne & CDM 2030',
      en: 'Mythological & Phoenician Era & 2030 World Cup',
      es: 'Época mitológica y fenicia',
      tzm: 'ⵜⴰⵙⵓⵜ ⵏ ⵉⵙⵓⵜⴰⵔ',
      de: 'Mythologische & Phönizische Ära',
      it: 'Epoca Mitologica e Fenicia',
      pt: 'Era Mitológica e Fenícia',
      zh: '神话与腓尼基时期及2030世界杯',
      nl: 'Mythologische & Fenicische Tijdperk'
    },
    title: {
      ar: 'مغارة هرcules ورأس سبارطيل (ملتقى المتوسط والأطلسي)',
      fr: 'Grottes d’Hercule & Cap Spartel',
      en: 'Hercules Caves & Cap Spartel (Strait of Gibraltar)',
      es: 'Cuevas de Hércules y Cabo Espartel',
      tzm: 'ⵎⵖⴰⵕⵜ ⵏ ⵀⵉⵔⴽⵓⵍⵉⵙ',
      de: 'Herkuleshöhlen & Cap Spartel',
      it: 'Grotte di Ercole e Capo Spartel',
      pt: 'Grutas de Hércules e Cabo Spartel',
      zh: '大力神洞与斯帕特尔角（地中海与大西洋交汇处）',
      nl: 'Herculesgrotten & Cap Spartel'
    },
    shortDescription: {
      ar: 'كهف أسطوري عجيب يطل بفتحة على شكل خريطة إفريقيا نحو المحيط، حيث يلتقي البحر الأبيض المتوسط بالمحيط الأطلسي.',
      fr: 'Grotte légendaire ouvrant sur l’océan, où la Méditerranée épouse l’Atlantique.',
      en: 'A legendary cave complex featuring an opening shaped remarkably like the continent of Africa.',
      es: 'Cueva legendaria con una abertura con forma de África.',
      tzm: 'ⵎⵖⴰⵕⵜ ⵜⴰⵎⵙⵙⵓⵔⵉⵜ.',
      de: 'Eine legendäre Höhle mit einer Öffnung in Form des afrikanischen Kontinents.',
      it: 'Una grotta leggendaria con un’apertura a forma del continente africano.',
      pt: 'Uma gruta lendária com uma abertura em forma do continente africano.',
      zh: '一个传奇的天然海蚀洞，其洞口形状酷似非洲大陆轮廓。',
      nl: 'Een legendarische grot met een opening in de vorm van het continent Afrika.'
    },
    historicalSummary: {
      ar: 'ترتبط مغارة هرقل بالأساطير اليونانية القديمة، حيث يُعتقد أن البطل الأسطوري هرقل استراح فيها.',
      fr: 'Associée aux légendes grecques d’Hercule, la grotte témoigne d’une occupation néolithique.',
      en: 'Rich in Greco-Roman mythology where Hercules reportedly rested during his twelve labors.',
      es: 'Asociada a las leyendas griegas.',
      tzm: 'ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ ⵎⵖⴰⵕⵜ.',
      de: 'Verbunden mit griechischen Mythen.',
      it: 'Associata alle leggende greche.',
      pt: 'Associada às lendas gregas.',
      zh: '流传着古希腊神话中大力神在此休憩的传说。',
      nl: 'Geassocieerd met Griekse mythen.'
    },
    humanStory: {
      name: {
        ar: 'عبد اللطيف الطنجوي (مرشد خبير بالأساطير)',
        fr: 'Abdellatif Tangawi (Guide expert des légendes)',
        en: 'Abdellatif Tangawi (Mythology & Heritage Guide)',
        es: 'Abdellatif Tangawi',
        tzm: 'ⵄⴱⴷⵍⵍⵟⵉⴼ',
        de: 'Abdellatif Tangawi',
        it: 'Abdellatif Tangawi',
        pt: 'Abdellatif Tangawi',
        zh: '阿卜杜拉蒂夫·坦加维（向导）',
        nl: 'Abdellatif Tangawi'
      },
      role: {
        ar: 'حارس أسرار مضيق جبل طارق ومغارة هرقل',
        fr: 'Conservateur des mystères du détroit de Gibraltar',
        en: 'Guardian of the Straits of Gibraltar Mysteries',
        es: 'Guardián del estrecho',
        tzm: 'ⴰⵏⵙⵙⵉⵅⴼ',
        de: 'Hüter der Straße von Gibraltar',
        it: 'Custode dello stretto',
        pt: 'Guardião do Estreito',
        zh: '直布罗陀海峡秘境守护者',
        nl: 'Bewaker van de Straat'
      },
      story: {
        ar: 'يقضي عبد اللطيف أيامه شارحاً للزوار كيف نحتت الأمواج البشرية والطبيعة هذه المغارة الأسطورية.',
        fr: 'Abdellatif explique aux visiteurs comment les vagues ont sculpté cette merveille.',
        en: 'Abdellatif guides visitors through the chambers, explaining how millennia of Atlantic tides sculpted the rock.',
        es: 'Abdellatif explica cómo las olas esculpieron.',
        tzm: 'ⵢⴻⵙⵙⵓⴼⵖⴷ.',
        de: 'Abdellatif erklärt das Wunder.',
        it: 'Abdellatif spiega la meraviglia.',
        pt: 'Abdellatif explica a maravilha.',
        zh: '阿卜杜拉蒂夫向游客讲述大西洋潮汐如何历经千年雕刻出这扇窗户。',
        nl: 'Abdellatif legt het wonder uit.'
      },
      quote: {
        ar: '"من مغارة هرقل، تنظر نحو الأفق حيث يلامس الأزرق الأطلسي زرقة المتوسط."',
        fr: '« Depuis la grotte, l’horizon unit l’Atlantique et la Méditerranée. »',
        en: '"Looking out through the Africa-shaped opening, the Atlantic and Mediterranean merge."',
        es: '« Desde la cueva, el Atlántico y el Mediterráneo se unen. »',
        tzm: '« ⵢⵉⵍⵍ ⴷ ⵓⴳⴰⵔⴰⵡ. »',
        de: '„Von der Höhle aus vereinen sich Atlantik und Mittelmeer.“',
        it: '« Dalla grotta, Atlantico e Mediterraneo si uniscono. »',
        pt: '« Da gruta, o Atlântico e o Mediterrâneo unem-se. »',
        zh: '“透过洞口望去，大西洋与地中海完美交融。”',
        nl: '„Vanaf de grot verenigen de oceanen zich.“'
      }
    },
    culturalTip: {
      ar: 'احرص على زيارة رأس سبارطيل ومغارة هرقل عند غروب الشمس.',
      fr: 'Visitez le Cap Spartel et les Grottes au coucher du soleil.',
      en: 'Visit Cap Spartel lighthouse and Hercules Caves at dusk to witness the golden sun.',
      es: 'Visita el Cabo Espartel al atardecer.',
      tzm: 'ⵥⵕ ⵜⴰⴼⴰⵡⵜ.',
      de: 'Besuchen Sie Cap Spartel bei Sonnenuntergang.',
      it: 'Visita Capo Spartel al tramonto.',
      pt: 'Visite o Cabo Spartel ao pôr do sol.',
      zh: '黄昏时分参观斯帕特尔角灯塔与大力神洞。',
      nl: 'Bezoek Cap Spartel bij zonsondergang.'
    },
    worldCupCity: true,
    coordinates: { lat: 35.7578, lng: -5.9392 },
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    directions: {
      ar: 'تقع مغارة هرقل على بعد 14 كم غرب مدينة طنجة على طريق الساحل الأطلسي. يمكن الوصول إليها بسيارات الأجرة الكبيرة.',
      fr: 'Situées à 14 km à l’ouest de Tanger. Accessibles en grand taxi.',
      en: 'Located 14 km west of Tangier along the scenic Atlantic coast road. Easily accessible by grand taxi.',
      es: 'Situadas a 14 km al oeste de Tánger.',
      tzm: 'ⵏⵏⵉⴳ ⵜⴰⵏⵊⴰ.',
      de: 'Ca. 14 km westlich von Tanger.',
      it: 'Situate a 14 km a ovest di Tangeri.',
      pt: 'Localizadas a 14 km a oeste de Tânger.',
      zh: '位于丹吉尔以西14公里的大西洋沿岸，可乘大出租车前往。',
      nl: 'Gelegen op 14 km ten westen van Tanger.'
    },
    touristServices: [
      {
        type: 'hotel',
        name: {
          ar: 'فندق إل مينزه طنجة العريق',
          fr: 'Hotel El Minzah Tangier',
          en: 'El Minzah Luxury Hotel Tangier',
          es: 'El Minzah',
          tzm: 'ⴼⵓⵏⴷⵓ⵰',
          de: 'El Minzah',
          it: 'El Minzah',
          pt: 'El Minzah',
          zh: '丹吉尔埃尔敏扎传奇酒店',
          nl: 'El Minzah'
        },
        description: {
          ar: 'فندق أسطوري استضاف كبار المشاهير والأدباء على مر العصور.',
          fr: 'Palais légendaire ayant hébergé des écrivains et artistes.',
          en: 'Legendary historic hotel overlooking the strait, hosting writers and royalty.',
          es: 'Hotel histórico.',
          tzm: 'ⵉⴳⵎⴰⵏ',
          de: 'Legendäres historisches Hotel.',
          it: 'Hotel storico.',
          pt: 'Hotel histórico.',
          zh: '传奇的历史名酒店，接待过无数文人墨客。',
          nl: 'Legendarisch historisch hotel.'
        },
        rating: 4.8,
        priceRange: '$$$',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
      },
      {
        type: 'restaurant',
        name: {
          ar: 'مطعم الحافة التاريخي',
          fr: 'Café Hafa Tangier',
          en: 'Café Hafa Tangier',
          es: 'Café Hafa',
          tzm: 'ⵎⴰⵇⵀⴰ',
          de: 'Café Hafa',
          it: 'Café Hafa',
          pt: 'Café Hafa',
          zh: '丹吉尔哈法悬崖茶馆',
          nl: 'Café Hafa'
        },
        description: {
          ar: 'مقهى أسطوري على جرف بحري يقدم الشاي بإطلالة على إسبانيا.',
          fr: 'Célèbre terrasse face à l’Espagne depuis 1921.',
          en: 'Iconic cliffside terrace operating since 1921, overlooking Spain.',
          es: 'Terraza mítica.',
          tzm: 'ⵜⴰⵙⵓⵏⵜ',
          de: 'Kult-Terrasse mit Blick.',
          it: 'Celebre terrazza.',
          pt: 'Terraço icônico.',
          zh: '自1921年运营的标志性悬崖露台茶馆，隔海相望西班牙。',
          nl: 'Iconisch terras.'
        },
        rating: 4.9,
        priceRange: '$',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
      }
    ],
    passportStamp: {
      code: 'TNG-10',
      title: {
        ar: 'ختم مغارة هرقل وطنجة 2030',
        fr: 'Cachet des Grottes d’Hercule & Tanger',
        en: 'Tangier & Hercules Caves Stamp',
        es: 'Sello de Tánger y Cuevas de Hércules',
        tzm: 'ⵜⴰⵙⵎⴰⵖⵜ ⵏ ⵜⴰⵏⵊⴰ',
        de: 'Tanger & Herkuleshöhlen Stempel',
        it: 'Timbro di Tangeri e Grotte di Ercole',
        pt: 'Selo de Tânger e Grutas de Hércules',
        zh: '丹吉尔与大力神洞印章',
        nl: 'Tanger & Herculesgrotten Zegel'
      },
      description: {
        ar: 'شاهد على أساطير مضيق جبل طارق وبوابة إفريقيا والأوروبا بمونديال 2030.',
        fr: 'Témoin des mythes de Gibraltar et de la porte de l’Afrique.',
        en: 'Witness to Gibraltar myths, African gateway, and 2030 World Cup hosting.',
        es: 'Testigo de los mitos.',
        tzm: 'ⴰⵙⵙⴼⵍⴷ ⵏ ⵜⵥⵓⵕⵉ.',
        de: 'Zeuge der Mythen.',
        it: 'Testimone dei miti.',
        pt: 'Testemunha dos mitos.',
        zh: '见证直布罗陀神话与非洲门户的历史印记。',
        nl: 'Getuige van mythen.'
      }
    },
    quizQuestions: [
      {
        id: 'tng-q1',
        targetMode: 'all',
        question: {
          ar: 'ما هو الشكل الطبيعي العجيب الذي تتميز به فتحة مغارة هرقل بطنجة؟',
          fr: 'Quelle forme remarquable l’ouverture de la grotte d’Hercule a-t-elle ?',
          en: 'What remarkable natural shape does the opening of the Hercules Cave resemble?',
          es: '¿Qué forma tiene la abertura?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⴰⵙⴽⴽⵉⵍ?',
          de: 'Welche Form hat die Höhlenöffnung?',
          it: 'Quale forma ha l’apertura?',
          pt: 'Qual forma tem a abertura?',
          zh: '大力神洞的天然洞口呈现出什么奇妙的形状？',
          nl: 'Welke vorm heeft de opening?'
        },
        options: [
          {
            ar: 'شكل خريطة قارة إفريقيا نحو المحيط',
            fr: 'La forme de la carte du continent africain',
            en: 'The shape of the African continent map',
            es: 'La forma del mapa de África',
            tzm: 'ⵜⴰⵙⴽⵍⵜ ⵏ ⵜⴼⵔⵉⵇⵜ',
            de: 'Die Form der Karte Afrikas',
            it: 'La forma della mappa dell’Africa',
            pt: 'A forma do mapa da África',
            zh: '酷似非洲大陆地图轮廓',
            nl: 'De vorm van de kaart van Afrika'
          },
          {
            ar: 'شكل هلال رمضان',
            fr: 'La forme d’un croissant de lune',
            en: 'A crescent moon',
            es: 'Una luna',
            tzm: 'ⴰⵢⵢⵓⵔ',
            de: 'Ein Halbmond',
            it: 'Una mezzaluna',
            pt: 'Uma lua',
            zh: '弯月形',
            nl: 'Een halve maan'
          },
          {
            ar: 'شكل نجمة خماسية',
            fr: 'Une étoile à cinq branches',
            en: 'A five-pointed star',
            es: 'Una estrella',
            tzm: 'ⵉⵜⵜⵔⵉ',
            de: 'Ein Stern',
            it: 'Una stella',
            pt: 'Uma estrela',
            zh: '五角星形',
            nl: 'Een ster'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تتميز مغارة هرقل بفتحته البحرية العجيبة التي تجسد بدقة مذهلة خريطة قارة إفريقيا.',
          fr: 'L’ouverture maritime de la grotte reproduit avec précision la carte de l’Afrique.',
          en: 'The cave’s ocean-facing opening remarkably mirrors the geographical silhouette of the African continent.',
          es: 'La abertura reproduce el mapa de África.',
          tzm: 'ⵎⵖⴰⵕⵜ ⵜⴻⵜⵜⵓⵢⴰⵙⵙⴰⵏ.',
          de: 'Die Meeresöffnung spiegelt die Karte Afrikas wider.',
          it: 'L’apertura riproduce la mappa dell’Africa.',
          pt: 'A abertura reproduz o mapa da África.',
          zh: '洞穴面向海洋的天然开口令人惊叹地映衬出非洲大陆的地理轮廓。',
          nl: 'De opening weerspiegelt de kaart van Afrika.'
        }
      }
    ],
    threeDChallenge: {
      type: 'era_transform',
      title: {
        ar: 'استكشاف مغارة هرقل والتقاء البحارين',
        fr: 'Exploration des Grottes d’Hercule et du détroit',
        en: 'Hercules Cave & Strait of Gibraltar Explorer',
        es: 'Exploración de las Cuevas',
        tzm: 'ⴰⵔⵣⵣⵓ ⵏ ⵎⵖⴰⵕⵜ',
        de: 'Herkuleshöhlen Erkundung',
        it: 'Esplorazione Grotte',
        pt: 'Exploração das Grutas',
        zh: '大力神洞与直布罗陀海峡三维探索',
        nl: 'Herculesgrotten verkenning'
      },
      description: {
        ar: 'قم بتوجيه الضوء وتركيب الصخور الأسطورية لمغارة هرقل في مشهد ثلاثي الأبعاد.',
        fr: 'Ajustez la lumière et assemblez les roches des Grottes en 3D.',
        en: 'Adjust lighting and assemble the legendary rock chambers of Hercules Caves in a 3D simulation.',
        es: 'Ajusta la luz en 3D.',
        tzm: 'ⵙⵙⴽⵏ ⵜⵉⴼⴰⵡⵜ 3D.',
        de: 'Passen Sie das Licht in 3D an.',
        it: 'Regola la luce in 3D.',
        pt: 'Ajuste a luz em 3D.',
        zh: '在3D模拟中调整光影并组合大力神洞的传奇岩洞。',
        nl: 'Pas het licht aan in 3D.'
      },
      instructions: {
        ar: 'وجه زاوية الرؤية نحو فتحة إفريقيا واستمتع بمشهد التقاء المتوسط بالأطلسي.',
        fr: 'Orientez la vue vers l’ouverture en forme d’Afrique.',
        en: 'Position the viewpoint toward the Africa-shaped opening where oceans meet.',
        es: 'Orienta la vista.',
        tzm: 'ⵙⵙⴽⵏ ⴰⵎⴰⴳⵔ.',
        de: 'Richten Sie den Blick auf die Öffnung.',
        it: 'Orienta la vista.',
        pt: 'Oriente a vista.',
        zh: '将视角对准非洲轮廓的洞口。',
        nl: 'Richt het gezichtspunt op de opening.'
      },
      successMessage: {
        ar: 'أبدعت! لقد استكشفت أسرار مغارة هرقل وبوابة إفريقيا الساحرة.',
        fr: 'Brillant ! Vous avez percé les mystères de la porte de l’Afrique.',
        en: 'Brilliant! You unlocked the legendary mysteries of the African gateway.',
        es: '¡Brillante! Has desbloqueado los misterios.',
        tzm: 'ⵉⵖⵓⴷⴰ ⴰⵟⵟⴰⵙ!',
        de: 'Brillant! Sie haben die Mysterien entschlüsselt.',
        it: 'Brillante! Hai svelato i misteri.',
        pt: 'Brilhante! Você desvendou os mistérios.',
        zh: '太出色了！你成功解开了非洲门户的传奇奥秘。',
        nl: 'Briljant! Je hebt de mysteries ontsluierd.'
      }
    },
    badgeColor: 'sky'
  }
];

export interface StudentCurriculumTopic {
  id: string;
  stage: AudienceMode;
  title: LocalizedText;
  summary: LocalizedText;
  keyDates: string;
  historicalFigures: LocalizedText[];
  questions: QuizQuestion[];
}

export const CURRICULUM_TOPICS: StudentCurriculumTopic[] = [
  {
    id: 'prim-1',
    stage: 'primary',
    title: {
      ar: 'وطني المغرب: جغرافية، تاريخ ومعالم أثرية ومونديال 2030',
      fr: 'Mon pays le Maroc : Géographie, Histoire, Monuments & CDM 2030',
      en: 'My Country Morocco: Geography, History, Landmarks & 2030 World Cup',
      es: 'Mi país Marruecos: Geografía, Historia y Mundial 2030',
      tzm: 'ⵜⴰⵎⵓⵔⵜ ⵏⵏⵖ ⵍⵎⵖⵔⵉⴱ',
      de: 'Mein Land Marokko: Geographie, Geschichte und WM 2030',
      it: 'Il mio paese Marocco: Geografia, Storia e Mondiali 2030',
      pt: 'Meu país Marrocos: Geografia, História e Copa 2030',
      zh: '我的祖国摩洛哥：地理、历史、地标与2030世界杯',
      nl: 'Mijn land Marokko: Geografie, Geschiedenis & WK 2030'
    },
    summary: {
      ar: 'نتعرف في هذا الدرس الشيق على مدن المغرب العريقة، جغرافيتها الساحرة من جبال الأطلس إلى الصحراء، وأعلامها التاريخية استعداداً لمونديال 2030.',
      fr: 'Découverte ludique des cités historiques du Maroc et de ses monuments en route vers la Coupe du Monde 2030.',
      en: 'An engaging introduction to Morocco’s historic cities, geography, and iconic landmarks on the road to the 2030 World Cup.',
      es: 'Descubrimiento lúdico rumo al Mundial 2030.',
      tzm: 'ⴰⵙⵙⵏⴻⵏ ⵏ ⵜⵎⵓⵔⵜ ⵏ ⵍⵎⵖⵔⵉⴱ.',
      de: 'Eine spannende Entdeckung der historischen Städte.',
      it: 'Una scoperta divertente delle città storiche.',
      pt: 'Uma descoberta divertida das cidades.',
      zh: '趣味探索摩洛哥的历史名城以及迎接2030年世界杯的文化地标。',
      nl: 'Een boeiende kennismaking met Marokko.'
    },
    keyDates: 'المغرب المعاصر - تراث الأجيال ومونديال 2030',
    historicalFigures: [
      { ar: 'فاطمة الفهرية', fr: 'Fatima al-Fihri', en: 'Fatima al-Fihri', es: 'Fatima al-Fihri', tzm: 'ⴼⴰⵟⵉⵎⴰ', de: 'Fatima al-Fihri', it: 'Fatima al-Fihri', pt: 'Fatima al-Fihri', zh: '法蒂玛·菲赫里', nl: 'Fatima al-Fihri' },
      { ar: 'الأبطال المغاربة', fr: 'Héros nationaux', en: 'National Heroes', es: 'Héroes nacionales', tzm: 'ⵉⴱⵟⵟⴰⵍⵏ', de: 'Nationale Helden', it: 'Eroi nazionali', pt: 'Heróis nacionais', zh: '民族英雄', nl: 'Nationale helden' }
    ],
    questions: [
      {
        id: 'p-q1',
        targetMode: 'primary',
        question: {
          ar: 'ما هي عاصمة المملكة المغربية الإدارية؟',
          fr: 'Quelle est la capitale administrative du Royaume du Maroc ?',
          en: 'What is the administrative capital of the Kingdom of Morocco?',
          es: '¿Cuál es la capital administrativa?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⵜⴰⵎⴰⵏⴰⵖⵜ?',
          de: 'Was ist die administrative Hauptstadt?',
          it: 'Qual è la capitale amministrativa?',
          pt: 'Qual é a capital administrativa?',
          zh: '摩洛哥王国的行政首都位于哪里？',
          nl: 'Wat is de administratieve hoofdstad?'
        },
        options: [
          { ar: 'الرباط', fr: 'Rabat', en: 'Rabat', es: 'Rabat', tzm: 'ⵕⵕⴱⴰⵟ', de: 'Rabat', it: 'Rabat', pt: 'Rabat', zh: '拉巴特', nl: 'Rabat' },
          { ar: 'مراكش', fr: 'Marrakech', en: 'Marrakech', es: 'Marrakech', tzm: 'ⵎⵕⵕⴰⴽⵛ', de: 'Marrakesch', it: 'Marrakech', pt: 'Marraquexe', zh: '马拉喀什', nl: 'Marrakesch' },
          { ar: 'طنجة', fr: 'Tanger', en: 'Tangier', es: 'Tánger', tzm: 'ⵜⴰⵏⵊⴰ', de: 'Tanger', it: 'Tangeri', pt: 'Tânger', zh: '丹吉尔', nl: 'Tanger' }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'الرباط هي العاصمة الإدارية للمملكة المغربية وتضم معالم تاريخية عريقة.',
          fr: 'Rabat est la capitale administrative du Maroc et abrite des trésors historiques.',
          en: 'Rabat is the administrative capital of Morocco, housing historic treasures like Tour Hassan.',
          es: 'Rabat es la capital.',
          tzm: 'ⵕⵕⴱⴰⵟ ⵜⴳⴰ ⵜⴰⵎⴰⵏⴰⵖⵜ.',
          de: 'Rabat ist die Hauptstadt.',
          it: 'Rabat è la capitale.',
          pt: 'Rabat é a capital.',
          zh: '拉巴特是摩洛哥的行政首都。',
          nl: 'Rabat is de hoofdstad.'
        }
      }
    ]
  },
  {
    id: 'mid-1',
    stage: 'middle',
    title: {
      ar: 'الدول الإسلامية والإمبراطورية الكبرى في تاريخ المغرب',
      fr: 'Les grandes dynasties islamiques et impériales du Maroc',
      en: 'Major Islamic & Imperial Dynasties in Moroccan History',
      es: 'Grandes dinastías',
      tzm: 'ⵜⵉⵙⵓⵜⵉⵏ ⵜⵉⵏⵙⵍⵎⵉⵏ',
      de: 'Große islamische Dynastien',
      it: 'Grandi dinastie islamiche',
      pt: 'Grandes dinastias islâmicas',
      zh: '摩洛哥历史上的各大伊斯兰帝国王朝',
      nl: 'Grote islamitische dynastieën'
    },
    summary: {
      ar: 'دراسة معمقة لتأسيس الدولة المغربية المستقلة على يد الأدارسة، وامتداد الدول الإمبراطورية الكبرى.',
      fr: 'Étude approfondie de la fondation de l’État marocain sous les Idrissides.',
      en: 'In-depth study of the foundation of the independent Moroccan state under the Idrisids.',
      es: 'Estudio profundo de la fundación.',
      tzm: 'ⴰⵙⵙⵏⴻⵏ ⵏ ⵜⵙⵓⵜⵉⵏ.',
      de: 'Vertiefte Studie zur Gründung.',
      it: 'Studio approfondito.',
      pt: 'Estudo aprofundado.',
      zh: '深入研究在伊德里斯王朝领导下建立的独立摩洛哥国。',
      nl: 'Diepgaande studie van de stichting.'
    },
    keyDates: 'القرن 8م إلى القرن 17م - العصور الوسطى والحديثة',
    historicalFigures: [
      { ar: 'مولاي إدريس الأول والثاني', fr: 'Moulay Idriss I & II', en: 'Moulay Idriss I & II', es: 'Moulay Idrís', tzm: 'ⵎⵓⵍⴰⵢ ⵉⴷⵔⵉⵙ', de: 'Moulay Idriss', it: 'Moulay Idriss', pt: 'Moulay Idriss', zh: '穆莱·伊德里斯', nl: 'Moulay Idriss' },
      { ar: 'يعقوب المنصور الموحدي', fr: 'Yaâقoub al-Mansour', en: 'Yaqub al-Mansour', es: 'Yaqub al-Mansur', tzm: 'ⵢⵄⵇⵓⴱ ⵍⵎⵏⵚⵓⵕ', de: 'Yaqub al-Mansur', it: 'Yaqub al-Mansour', pt: 'Yaqub al-Mansour', zh: '雅库布·曼苏尔', nl: 'Yaqub al-Mansour' },
      { ar: 'ابن خلدون العبقرية التاريخية', fr: 'Ibn Khaldun', en: 'Ibn Khaldun', es: 'Ibn Jaldún', tzm: 'ⵉⴱⵏ ⵅⴰⵍⴷⵓⵏ', de: 'Ibn Chaldun', it: 'Ibn Khaldun', pt: 'Ibn Khaldun', zh: '伊本·赫勒敦', nl: 'Ibn Khaldun' }
    ],
    questions: [
      {
        id: 'm-q1',
        targetMode: 'middle',
        question: {
          ar: 'في أي قرن وُضعت الأسس الأولى للدولة المغربية المستقلة مع تأسيس الدولة الإدريسية؟',
          fr: 'Au cours de quel siècle la dynastie idrisside a-t-elle posé les bases ?',
          en: 'In which century did the Idrisid dynasty establish the foundations of the independent Moroccan state?',
          es: '¿En qué siglo se fundó?',
          tzm: 'ⵎⴰⵏⵉ ⵜⵙⵙⵏⵜⴰ?',
          de: 'In welchem Jahrhundert?',
          it: 'In quale secolo?',
          pt: 'Em qual século?',
          zh: '伊德里斯王朝在哪一个世纪奠定了独立摩洛哥国的基础？',
          nl: 'In welke eeuw?'
        },
        options: [
          {
            ar: 'القرن الثامن الميلادي (القرن الثاني الهجري)',
            fr: 'VIIIe siècle (IIe siècle de l’Hégire)',
            en: '8th century CE (2nd century AH)',
            es: 'Siglo VIII d. C.',
            tzm: 'ⵜⴰⵙⵓⵜ ⵜⵉⵙⵙ ⵜⴰⵎⵜ',
            de: '8. Jahrhundert',
            it: 'VIII secolo',
            pt: 'Século VIII',
            zh: '公元8世纪',
            nl: '8e eeuw'
          },
          {
            ar: 'القرن التاسع عشر الميلادي',
            fr: 'XIXe siècle',
            en: '19th century CE',
            es: 'Siglo XIX',
            tzm: 'ⵜⴰⵙⵓⵜ 19',
            de: '19. Jahrhundert',
            it: 'XIX secolo',
            pt: 'Século XIX',
            zh: '公元19世纪',
            nl: '19e eeuw'
          },
          {
            ar: 'القرن العشرين الميلادي',
            fr: 'XXe siècle',
            en: '20th century CE',
            es: 'Siglo XX',
            tzm: 'ⵜⴰⵙⵓⵜ 20',
            de: '20. Jahrhundert',
            it: 'XX secolo',
            pt: 'Século XX',
            zh: '公元20世纪',
            nl: '20e eeuw'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'تأسست الدولة الإدريسية في أواخر القرن الثامن الميلادي مع مولاي إدريس الأول.',
          fr: 'La dynastie idrisside a vu le jour à la fin du VIIIe siècle avec Idriss Ier.',
          en: 'The Idrisid dynasty was founded in the late 8th century with Idris I.',
          es: 'La dinastía idrisí nació a finales del siglo VIII.',
          tzm: 'ⵜⵙⵙⵏⵜⴰ ⵜⵙⵓⵜ.',
          de: 'Die Idrisiden-Dynastie wurde im späten 8. Jahrhundert gegründet.',
          it: 'La dinastia idriside fu fondata alla fine dell’VIII secolo.',
          pt: 'A dinastia idríssida foi fundada no final do século VIII.',
          zh: '伊德里斯王朝于公元8世纪末由穆莱·伊德里斯一世创立。',
          nl: 'De Idrisidische dynastie werd gesticht in de late 8e eeuw.'
        }
      }
    ]
  },
  {
    id: 'high-1',
    stage: 'high',
    title: {
      ar: 'التطور التاريخي، الدبلوماسية العريقة والجيوبوليتيك المتوسطي والإفريقي للمغرب',
      fr: 'Évolution historique, diplomatie séculaire et géopolitique du Maroc',
      en: 'Historical Evolution, Secular Diplomacy, and Geopolitics of Morocco',
      es: 'Evolución histórica y geopolítica',
      tzm: 'ⴰⵙⴱⵓⵖⵍⵓ ⴰⵎⵣⵔⴰⵢ',
      de: 'Historische Entwicklung',
      it: 'Evoluzione storica',
      pt: 'Evolução histórica',
      zh: '摩洛哥的历史演变与地缘政治格局',
      nl: 'Historische evolutie'
    },
    summary: {
      ar: 'تحليل معمق لدور المغرب الاستراتيجي كجسر حضاري وتجاري بين إفريقيا وأوروبا، وصولاً إلى النهضة المعاصرة ومونديال 2030.',
      fr: 'Analyse géostratégique du rôle pivot du Maroc comme pont entre l’Afrique et l’Europe et la CDM 2030.',
      en: 'Comprehensive analysis of Morocco’s geostrategic role as a civilizational bridge between Africa and Europe, and co-hosting the 2030 World Cup.',
      es: 'Análisis del papel geopolítico.',
      tzm: 'ⴰⵙⵙⵏⴻⵏ ⵏ ⵜⴷⴱⵍⵓⵎⴰⵙⵉⵜ.',
      de: 'Umfassende Analyse.',
      it: 'Analisi del ruolo.',
      pt: 'Análise do papel.',
      zh: '深入分析摩洛哥作为连接非洲与欧洲的文明桥梁及2030年世界杯的历史担当。',
      nl: 'Uitgebreide analyse.'
    },
    keyDates: 'من العصور القديمة إلى العصر الحديث ورؤية المغرب 2030',
    historicalFigures: [
      { ar: 'السلطان أحمد المنصور الذهبي', fr: 'Sultan Ahmed al-Mansour', en: 'Sultan Ahmed al-Mansour', es: 'Sultán Ahmed al-Mansour', tzm: 'ⴰⵃⵎⴷ ⵍⵎⵏⵚⵓⵕ', de: 'Sultan Ahmed al-Mansour', it: 'Sultano Ahmed al-Mansour', pt: 'Sultão Ahmed al-Mansour', zh: '苏丹艾哈迈德·曼苏尔', nl: 'Sultan Ahmed al-Mansour' },
      { ar: 'الملك محمد الخامس والملك الحسن الثاني', fr: 'Mohammed V et Hassan II', en: 'Mohammed V & Hassan II', es: 'Mohammed V y Hassan II', tzm: 'ⵎⵓⵃⵎⵎⴷ 5', de: 'Mohammed V & Hassan II', it: 'Mohammed V e Hassan II', pt: 'Mohammed V e Hassan II', zh: '穆罕默德五世与哈桑二世国王', nl: 'Mohammed V & Hassan II' },
      { ar: 'الملك محمد السادس (باني المغرب المعاصر)', fr: 'Roi Mohammed VI', en: 'King Mohammed VI', es: 'Rey Mohammed VI', tzm: 'ⴰⴳⵍⵍⵉⴷ ⵎⵓⵃⵎⵎⴷ 6', de: 'König Mohammed VI.', it: 'Re Mohammed VI', pt: 'Rei Mohammed VI', zh: '穆罕默德六世国王', nl: 'Koning Mohammed VI' }
    ],
    questions: [
      {
        id: 'h-q1',
        targetMode: 'high',
        question: {
          ar: 'ما هو الدور الاستراتيجي التاريخي والحضاري الذي طالما لعبه المغرب كملتقى بين إفريقيا وأوروبا والمتوسط؟',
          fr: 'Quel rôle géostratégique et civilisationnel le Maroc a-t-il joué entre l’Afrique et l’Europe ?',
          en: 'What major geostrategic and civilizational role has Morocco played between Africa, Europe, and the Mediterranean?',
          es: '¿Qué papel geoestratégico?',
          tzm: 'ⵎⴰ ⴰⴷ ⵉⴳⴰⵏ ⵜⴰⵡⵓⵔⵉ?',
          de: 'Welche Rolle spielte Marokko?',
          it: 'Quale ruolo ha svolto il Marocco?',
          pt: 'Qual papel o Marrocos desempenhou?',
          zh: '摩洛哥在非洲、欧洲与地中海之间长期扮演着怎样的重大地缘战略角色？',
          nl: 'Welke rol heeft Marokko gespeeld?'
        },
        options: [
          {
            ar: 'جسر استراتيجي تجاري، حضاري ودبلوماسي يربط بين إفريقيا وعمقه المتوسطي والأوروبي',
            fr: 'Un pont géostratégique commercial, culturel et diplomatique reliant l’Afrique à l’Europe',
            en: 'A vital geostrategic trade, cultural, and diplomatic bridge linking Africa with Europe',
            es: 'Un puente comercial',
            tzm: 'ⴰⵙⴰⴳⵎ ⴰⵙⵜⵔⴰⵜⵉⵊⵉ',
            de: 'Eine geostrategische Handelsbrücke',
            it: 'Un ponte geostrategico',
            pt: 'Uma ponte geoestratégica',
            zh: '连接非洲与欧洲至关重要的地缘战略贸易、文化与外交桥梁',
            nl: 'Een geostrategische handelsbrug'
          },
          {
            ar: 'منطقة معزولة تماماً عن التجارة',
            fr: 'Une zone totalement isolée',
            en: 'An isolated enclave',
            es: 'Una zona aislada',
            tzm: 'ⵜⴰⵎⵏⴰⴹⵜ',
            de: 'Eine isolierte Enklave',
            it: 'Un’enclave isolata',
            pt: 'Um enclave isolado',
            zh: '完全隔离的飞地',
            nl: 'Een geïsoleerde enclave'
          },
          {
            ar: 'معبر بحري بلا تأثير',
            fr: 'Un simple passage sans impact',
            en: 'A mere temporary sea lane',
            es: 'Un simple paso',
            tzm: 'ⴰⵣⴰⵖⴰⵔ',
            de: 'Eine bloße Seeroute',
            it: 'Una semplice rotta',
            pt: 'Uma mera rota',
            zh: '毫无影响的海上航道',
            nl: 'Eenvoudige zeeroute'
          }
        ],
        correctAnswer: 0,
        explanation: {
          ar: 'شكل المغرب عبر التاريخ العريق صلة وصل استراتيجية وملتقى حوار وحضارة وتبادل بين القارات.',
          fr: 'Le Maroc a toujours constitué un carrefour civilisationnel majeur.',
          en: 'Throughout history, Morocco has served as a pivotal civilizational crossroads fostering dialogue and trade.',
          es: 'A lo largo de la historia, Marruecos ha sido un cruce de caminos.',
          tzm: 'ⵍⵎⵖⵔⵉⴱ ⵉⴳⴰ ⴰⵙⴰⴳⵎ.',
          de: 'Marokko war historisch stets ein bedeutender zivilisatorischer Scheideweg.',
          it: 'Nel corso della storia, il Marocco è stato un crocevia di civiltà.',
          pt: 'Ao longo da história, Marrocos tem sido um cruzamento de civilizações.',
          zh: '纵观历史，摩洛哥始终是促进跨洲对话、贸易与外交的关键文明十字路口。',
          nl: 'Door de geschiedenis heen is Marokko een cruciaal beschavingsknooppunt geweest.'
        }
      }
    ]
  }
];

export const UI_TRANSLATIONS: Record<string, Record<string, string>> = {
  ar: {
    appName: 'ريمكس موروكوديسيه / رحلة المغرب',
    tagline: 'رحلة استكشافية ثلاثية الأبعاد في التراث المغربي العريق ومعالم كأس العالم 2030',
    touristMode: 'السياح / كأس العالم 2030',
    primaryMode: 'الابتدائي',
    middleMode: 'الإعدادي',
    highMode: 'الثانوي التأهيلي',
    exploreMonuments: 'المعالم والتاريخ العريق',
    interactive3D: 'الاستكشاف والألعاب ثلاثية الأبعاد',
    curriculumQuiz: 'المنهاج التعليمي والاختبارات',
    passportStamps: 'جواز التراث والأختام الملكية',
    aiGuide: 'المرشد الحضاري الذكي',
    selectCity: 'اختر مدينة أو معلمة تاريخية لاستكشاف أسرارها:',
    historicalSummary: 'النبذة التاريخية الشاملة',
    humanStory: 'حكاية الإنسان والصنعة التقليدية',
    culturalTip: 'نصيحة ثقافية وسياحية',
    start3DChallenge: 'ابدأ التحدي التفاعلي ثلاثي الأبعاد',
    takeQuiz: 'اختبر معلوماتك التاريخية',
    unlockedStamps: 'الأختام المكتسبة في جوازك',
    xpPoints: 'نقاط المعرفة (XP)',
    streakDays: 'أيام التعلم المتتالية',
    backToList: 'العودة لقائمة المعالم',
    correctAnswer: 'إجابة تاريخية صحيحة!',
    wrongAnswer: 'محاولة مباركة، حاول مجدداً لاكتشاف الحقيقة!',
    didYouknow: 'هل تعلم من تاريخ المغرب؟',
    completeChallenge: 'إتمام التحدي بنجاح والحصول على الختم الملكي!',
    worldCup2030Badge: 'مدينة استضافة كأس العالم 2030 ⚽',
    switchLang: 'اللغة',
    switchMode: 'المستوى الدراسي',
    close: 'إغلاق',
    submit: 'تأكيد',
    next: 'السؤال التالي',
    score: 'النتيجة',
    directionsTab: 'الموقع وكيفية الذهاب',
    servicesTab: 'خدمات السائح والفنادق',
    getDirectionsBtn: 'احصل على الاتجاهات عبر خرائط جوجل 🧭',
    hotelsAndRest: 'فنادق وأماكن الراحة',
    restaurantsAndCafes: 'المطاعم والمقاهي'
  },
  fr: {
    appName: 'Remix Moroccodyssée / رحلة المغرب',
    tagline: 'Voyage immersif, historique et 3D à travers le patrimoine marocain et la Coupe du Monde 2030',
    touristMode: 'Touristes / CDM 2030',
    primaryMode: 'Primaire',
    middleMode: 'Collège',
    highMode: 'Lycée',
    exploreMonuments: 'Monuments & Histoire',
    interactive3D: 'Exploration 3D & Jeux',
    curriculumQuiz: 'Programme & Quiz',
    passportStamps: 'Passeport du Patrimoine',
    aiGuide: 'Guide Culturel IA',
    selectCity: 'Sélectionnez une cité ou un monument historique :',
    historicalSummary: 'Résumé Historique Approfondi',
    humanStory: 'L’Humain et l’Artisanat',
    culturalTip: 'Conseil Culturel & Pratique',
    start3DChallenge: 'Lancer le Défi 3D',
    takeQuiz: 'Passer le Quiz',
    unlockedStamps: 'Tampons du Passeport',
    xpPoints: 'Points de Savoir (XP)',
    streakDays: 'Série d’Apprentissage',
    backToList: 'Retour à la liste',
    correctAnswer: 'Bonne réponse historique !',
    wrongAnswer: 'Presque ! Essayez encore.',
    didYouknow: 'Le saviez-vous ?',
    completeChallenge: 'Valider le défi et remporter le tampon !',
    worldCup2030Badge: 'Ville hôte Coupe du Monde 2030 ⚽',
    switchLang: 'Langue',
    switchMode: 'Niveau',
    close: 'Fermer',
    submit: 'Valider',
    next: 'Question suivante',
    score: 'Score',
    directionsTab: 'Accès & Itinéraire',
    servicesTab: 'Services & Hôtels',
    getDirectionsBtn: 'Obtenir l’itinéraire Google Maps 🧭',
    hotelsAndRest: 'Hôtels & Hébergements',
    restaurantsAndCafes: 'Restaurants & Cafés'
  },
  en: {
    appName: 'Remix Moroccodyssée / رحلة المغرب',
    tagline: 'An immersive 3D historical & cultural journey through Moroccan heritage and the 2030 World Cup',
    touristMode: 'Tourists / World Cup 2030',
    primaryMode: 'Primary School',
    middleMode: 'Middle School',
    highMode: 'High School',
    exploreMonuments: 'Monuments & History',
    interactive3D: '3D Exploration & Games',
    curriculumQuiz: 'Curriculum & Quizzes',
    passportStamps: 'Heritage Passport Stamps',
    aiGuide: 'Cultural Guide AI',
    selectCity: 'Select a City or Monument to explore its history:',
    historicalSummary: 'Comprehensive Historical Summary',
    humanStory: 'Human Story & Craftsmanship',
    culturalTip: 'Cultural & Travel Tip',
    start3DChallenge: 'Start 3D Challenge',
    takeQuiz: 'Take History Quiz',
    unlockedStamps: 'Passport Stamps Unlocked',
    xpPoints: 'Knowledge XP',
    streakDays: 'Learning Streak',
    backToList: 'Back to List',
    correctAnswer: 'Correct Historical Answer!',
    wrongAnswer: 'Good try, try again!',
    didYouknow: 'Did you know?',
    completeChallenge: 'Complete challenge & claim stamp!',
    worldCup2030Badge: '2030 World Cup Host City ⚽',
    switchLang: 'Language',
    switchMode: 'Level',
    close: 'Close',
    submit: 'Submit',
    next: 'Next Question',
    score: 'Score',
    directionsTab: 'Location & Directions',
    servicesTab: 'Tourist Services & Hotels',
    getDirectionsBtn: 'Get Google Maps Directions 🧭',
    hotelsAndRest: 'Hotels & Resting Places',
    restaurantsAndCafes: 'Restaurants & Cafes'
  }
};
