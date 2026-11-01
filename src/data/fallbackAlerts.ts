export interface FallbackAlert {
  id: string;
  category: 'regulatory' | 'residency' | 'opportunity' | 'macro' | 'local' | 'intelligence' | 'lifestyle' | 'community' | 'fashion' | 'education' | 'sports';
  impact: 'High' | 'Medium' | 'Low';
  source: string;
  date: string;
  url?: string;
  title: { en: string; ar: string; ur: string };
  summary: { en: string; ar: string; ur: string };
  aiInsight: { en: string; ar: string; ur: string };
  createdAt?: string | Date;
}

export const FALLBACK_ALERTS: FallbackAlert[] = [
  {
    id: "fallback-mofa-global-visas-oct28-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Foreign Affairs",
    date: "October 28, 2026",
    url: "https://visa.mofa.gov.sa/",
    createdAt: "2026-10-28T02:00:54.861Z",
    title: {
      en: "Ministry of Foreign Affairs Launches Unified Digital Portal for Global Visas",
      ar: "وزارة الخارجية تطلق البوابة الرقمية الموحدة للتأشيرات العالمية",
      ur: "وزارت خارجہ نے عالمی ویزوں کے لیے متحدہ ڈیجیٹل پورتال کا آغاز کر دیا"
    },
    summary: {
      en: "The Ministry of Foreign Affairs has unveiled an upgraded unified digital visa portal streamlining global diplomatic and tourist processing, integrated with Nafath for enhanced security.",
      ar: "كشفت وزارة الخارجية عن بوابة رقمية موحدة ومتطورة للتأشيرات لتسهيل المعالجة الدبلوماسية والسياحية العالمية، وربطها بمنصة نفاذ لتعزيز الأمان.",
      ur: "وزارت خارجہ نے ایک اپ گریڈ شدہ متحدہ ڈیجیٹل ویزا پورتال کا نقاب کشائی کی ہے جو عالمی سفارتی اور سیاحتی کارروائیوں کو آسان بناتا ہے، اور بہتر سیکیورٹی کے لیے نفاذ کے ساتھ منسلک ہے۔"
    },
    aiInsight: {
      en: "This initiative significantly reduces processing times and bolsters digital infrastructure, aligning with Vision 2030 targets to attract 100 million visitors and facilitate seamless business travel.",
      ar: "تقلل هذه المبادرة بشكل كبير من أوقات المعالجة وتعزز البنية التحتية الرقمية، بما يتماشى مع أهداف رؤية 2030 لجذب 100 مليون زائر وتسهيل السفر التجاري.",
      ur: "یہ اقدام پروسیسنگ کے وقت کو نمایاں طور پر کم کرتا ہے اور ڈیجیٹل بنیادی ڈھانچے کو تقویت دیتا ہے، جو کہ 100 ملین زائرین کو راغب کرنے اور کاروباری سفر کو آسان بنانے کے وژن 2030 کے اہداف کے مطابق ہے۔"
    }
  },
  {
    id: "fallback-mcit-sdaia-ai-cloud-oct28-2026",
    category: "regulatory",
    impact: "High",
    source: "MCIT & SDAIA",
    date: "October 28, 2026",
    url: "https://www.mcit.gov.sa/",
    createdAt: "2026-10-28T02:05:00.000Z",
    title: {
      en: "MCIT and SDAIA Announce Next-Gen National AI Cloud Framework",
      ar: "وزارة الاتصالات وسدايا تعلانان عن إطار الحوسبة السحابية الوطنية للذكاء الاصطناعي",
      ur: "وزارت مواصلات اور سدایا نے اگلی نسل کے قومی اے آئی کلاؤڈ فریم ورک کا اعلان کر دیا"
    },
    summary: {
      en: "A collaborative framework between MCIT and SDAIA mandates sovereign data localization requirements for hyperscale cloud providers deploying enterprise AI models.",
      ar: "إطار تعاوني بين وزارة الاتصالات وسدايا يفرض متطلبات توطين البيانات السيادية لمزودي السحابة متعددي النطاق الذين ينشرون نماذج الذكاء الاصطناعي للشركات.",
      ur: "وزارت مواصلات اور سدایا کے درمیان باہمی تعاون پر مبنی فریم ورک انٹرپرائز اے آئی ماڈلز کو تعینات کرنے والے ہائپرسکیل کلاؤڈ فراہم کنندگان کے لیے خودمختار ڈیٹا لوکلائزیشن کے تقاضوں کو لازمی قرار دیتا ہے۔"
    },
    aiInsight: {
      en: "Strengthens digital sovereignty while positioning Saudi Arabia as the premier AI compute hub in the region, reassuring foreign investors on regulatory clarity.",
      ar: "يعزز السيادة الرقمية مع ترسيخ مكانة المملكة العربية السعودية كمركز رئيسي لحوسبة الذكاء الاصطناعي في المنطقة، مما يطمئن المستثمرين الأجانب بشأن وضوح الأنظمة.",
      ur: "ڈیجیٹل خودمختاری کو مضبوط بناتا ہے جبکہ سعودی عرب کو خطے میں اولین اے آئی کمپیوٹ ہب کے طور پر پوزیشن دیتا ہے، جس سے غیر ملکی سرمایہ کاروں کو ریگولیٹری وضاحت پر یقین دہانی ہوتی ہے۔"
    }
  },
  {
    id: "fallback-tourism-licensing-oct28-2026",
    category: "opportunity",
    impact: "Medium",
    source: "Ministry of Tourism",
    date: "October 28, 2026",
    url: "https://mt.gov.sa/",
    createdAt: "2026-10-28T02:10:00.000Z",
    title: {
      en: "Ministry of Tourism Introduces Simplified Licensing for Boutique Hospitality Projects",
      ar: "وزارة السياحة تقدم تراخيص مبسطة لمشاريع الضيافة التراثية والبوتيكية",
      ur: "وزارت سیاحت نے بوتیک ہاسپیٹیلٹی پروجیکٹس کے لیے آسان لائسنسنگ متعارف کروا دی"
    },
    summary: {
      en: "The Ministry of Tourism has rolled out streamlined regulatory licenses for boutique and heritage resorts, reducing compliance barriers for private investors across historical regions.",
      ar: "أطلقت وزارة السياحة تراخيص تنظيمية مبسطة للمنتجعات البوتيكية والتراثية، مما يقلل من حواجز الامتثال للمستثمرين الخاصين عبر المناطق التاريخية.",
      ur: "وزارت سیاحت نے بوتیک اور ورثے کے ریسورٹس کے لیے ہموار ریگولیٹری لائسنس جاری کیے ہیں، جو تاریخی خطوں میں نجی سرمایہ کاروں کے لیے تعمیل کی رکاوٹوں کو کم کرتے ہیں۔"
    },
    aiInsight: {
      en: "Accelerates regional destination development, diversifying the tourism portfolio beyond major urban centers and driving job creation in secondary markets.",
      ar: "يُسرع تطوير الوجهات الإقليمية، وينوع محفظة السياحة لتتجاوز المراكز الحضرية الكبرى ويدفع خلق فرص العمل في الأسواق الثانوية.",
      ur: "علاقائی منزل مقصود کی ترقی کو تیز کرتا ہے، بڑے شہری مراکز سے ہٹ کر سیاحت کے پورٹ فولیو کو متنوع بناتا ہے اور ثانوی مارکیٹوں میں روزگار کے مواقع پیدا کرتا ہے۔"
    }
  },
  {
    id: "fallback-sport-stadium-privatization-oct28-2026",
    category: "sports",
    impact: "High",
    source: "Ministry of Sport / SPL",
    date: "October 28, 2026",
    url: "https://spl.com.sa/",
    createdAt: "2026-10-28T02:15:00.000Z",
    title: {
      en: "Ministry of Sport and SPL Finalize Stadium Privatization Regulations",
      ar: "وزارة الرياضة ورابطة الدوري السعودي تضعان اللمسات الأخيرة على تنظيمات خصخصة الملاعب",
      ur: "وزارت کھیل اور ایس پی ایل نے اسٹیڈیم کی نجکاری کے ضوابط کو حتمی شکل دے دی"
    },
    summary: {
      en: "New regulatory guidelines issued by the Ministry of Sport and the Saudi Professional League allow private consortiums to acquire and operate club-associated stadiums.",
      ar: "تسمح الإرشادات التنظيمية الجديدة الصادرة عن وزارة الرياضة ورابطة الدوري السعودي للمحترفين للتحالفات الخاصة بتملك وتشغيل الملاعب المرتبطة بالأندية.",
      ur: "وزارت کھیل اور سعودی پروفیشنل لیگ کی طرف سے جاری کردہ نئے ریگولیٹری رہنما خطوط نجی کنسورشیم کو کلب سے وابستہ اسٹیڈیم حاصل کرنے اور چلانے کی اجازت دیتے ہیں۔"
    },
    aiInsight: {
      en: "A milestone for the sports sector privatization program, unlocking commercial revenues and enhancing fan engagement standards ahead of upcoming global mega-events.",
      ar: "علامة فارقة لبرنامج خصخصة القطاع الرياضي، حيث تفتح العائدات التجارية وتحسن معايير تفاعل الجماهير استعداداً للأحداث العالمية الكبرى القادمة.",
      ur: "کھیلوں کے شعبے کی نجکاری کے پروگرام کے لیے ایک سنگ میل، جو آنے والے عالمی میگا ایونٹس سے پہلے تجارتی آمدنی کو کھولتا ہے اور فین کی مصروفیت کے معیار کو بڑھاتا ہے۔"
    }
  },
  {
    id: "fallback-education-tech-quotas-oct28-2026",
    category: "education",
    impact: "Medium",
    source: "Ministry of Education",
    date: "October 28, 2026",
    url: "https://moe.gov.sa/",
    createdAt: "2026-10-28T02:20:00.000Z",
    title: {
      en: "Ministry of Education Expands Unified University Admission Quotas for Tech Fields",
      ar: "وزارة التعليم توسع حصص القبول الجامعي الموحد في التخصصات التقنية",
      ur: "وزارت تعلیم نے تکنیکی شعبوں کے لیے متحدہ یونیورسٹی کے داخلے کے کوٹے میں توسیع کر دی"
    },
    summary: {
      en: "The Ministry of Education has announced an expansion of enrollment quotas for specialized technology and engineering programs across major universities via the unified portal.",
      ar: "أعلنت وزارة التعليم عن توسيع حصص التسجيل لبرامج التكنولوجيا والهندسة المتخصصة عبر الجامعات الكبرى من خلال البوابة الموحدة.",
      ur: "وزارت تعلیم نے متحدہ پورتال کے ذریعے بڑی یونیورسٹیوں میں خصوصی ٹیکنالوجی اور انجینئری کے پروگراموں کے لیے داخلہ کوٹے میں توسیع کا اعلان کیا ہے۔"
    },
    aiInsight: {
      en: "Directly supplies the local labor market with high-skilled graduates tailored to meet the surging demands of Saudi Arabia's emerging digital economy.",
      ar: "يزود سوق العمل المحلي مباشرة بخريجين عالي المهارة مصممين لتلبية الطلب المتزايد لاقتصاد المملكة الرقمي الناشئ.",
      ur: "سعودی عرب کی ابھرتی ہوئی ڈیجیٹل معیشت کے بڑھتے ہوئے مطالبات کو پورا کرنے کے لیے تیار کردہ اعلی ہنر مند فارغ التحصیل افراد کے ساتھ مقامی مارکیٹ کو براہ راست فراہم کرتا ہے۔"
    }
  },
  {
    id: "fallback-hrsd-expat-mobility-oct28-2026",
    category: "residency",
    impact: "High",
    source: "HRSD / Qiwa",
    date: "October 28, 2026",
    url: "https://qiwa.sa/",
    createdAt: "2026-10-28T02:25:00.000Z",
    title: {
      en: "HRSD Updates Expat Labor Mobility Terms Under Qiwa Framework",
      ar: "وزارة الموارد البشرية تحدث شروط تنقل العمالة الوافدة ضمن إطار قوى",
      ur: "وزارت انسانی وسائل نے قوى فریم ورک کے تحت غیر ملکی مزدوروں کی نقل و حرکت کی شرائط کو اپ ڈیٹ کر دیا"
    },
    summary: {
      en: "The Ministry of Human Resources and Social Development introduced refined guidelines via the Qiwa platform regarding contractual flexibility and notice periods for skilled expatriates.",
      ar: "أدخلت وزارة الموارد البشرية والتنمية الاجتماعية إرشادات محسنة عبر منصة قوى بخصوص المرونة التعاقدية وفترات الإشعار للعمالة الوافدة الماهرة.",
      ur: "وزارت انسانی وسائل اور سماجی ترقی نے ہنر مند تارکین وطن کے لیے معاہدے کی لچک اور نوٹس کی مدت کے حوالے سے قوى پلیٹ فارم کے ذریعے بہتر رہنما خطوط متعارف کرائے ہیں۔"
    },
    aiInsight: {
      en: "Enhances labor market competitiveness, balances employer-employee rights, and drives talent retention within key strategic economic sectors.",
      ar: "يعزز تنافسية سوق العمل، ويوازن حقوق صاحب العمل والموظف، ويدفع الاحتفاظ بالمواهب داخل القطاعات الاقتصادية الاستراتيجية الرئيسية.",
      ur: "لیبر مارکیٹ کی مسابقت کو بڑھاتا ہے، آجر اور ملازم کے حقوق کو متوازن کرتا ہے، اور کلیدی اسٹریٹجک معاشی شعبوں کے اندر ٹیلنٹ کو برقرار رکھنے کو فروغ دیتا ہے۔"
    }
  },
  {
    id: "fallback-mofa-consular-portal-oct27-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Foreign Affairs (MOFA)",
    date: "October 27, 2026",
    url: "https://visa.mofa.gov.sa/",
    createdAt: "2026-10-27T08:00:00.000Z",
    title: {
      en: "Ministry of Foreign Affairs Launches Unified Digital Consular Portal for Global Investors",
      ar: "وزارة الخارجية تطلق البوابة القنصلية الرقمية الموحدة للمستثمرين الدوليين",
      ur: "وزارتِ خارجہ نے بین الاقوامی سرمایہ کاروں کے لیے مربوط ڈیجیٹل قونصلر پورٹل کا افتتاح کر دیا"
    },
    summary: {
      en: "The Saudi Ministry of Foreign Affairs has unveiled a centralized digital portal designed to expedite visa issuance and document attestation for foreign direct investors, aligning with Vision 2030 objectives.",
      ar: "أطلقت وزارة الخارجية السعودية بوابة رقمية مركزية مصممة لتسريع إصدار التأشيرات وتوثيق المستندات للمستثمرين الأجانب المباشرين، بما يتماشى مع أهداف رؤية السعودية 2030.",
      ur: "سعودی وزارتِ خارجہ نے ویزا کے اجرا اور دستاویزات کی تصدیق کو تیز کرنے کے لیے ایک مرکزی ڈیجیٹل پورٹل متعارف کرایا ہے جو براہِ راست غیر ملکی سرمایہ کاروں کے لیے ہے، جو وژن 2030 کے اہداف سے ہم آہنگ ہے۔"
    },
    aiInsight: {
      en: "This initiative significantly cuts bureaucratic friction, directly boosting Saudi Arabia's attractiveness as a premier global FDI destination by streamlining market entry requirements.",
      ar: "هذه المبادرة تخفض بشكل كبير الاحتكاك البيروقراطي، مما يعزز بشكل مباشر جاذبية المملكة العربية السعودية وجهة عالمية رائدة للاستثمار الأجنبي المباشر من خلال تبسيط متطلبات دخول السوق.",
      ur: "یہ اقدام بیوروکریٹک رکاوٹوں کو نمایاں طور پر کم کرتا ہے، مارکیٹ میں داخلے کی ضروریات کو آسان بنا کر سعودی عرب کو عالمی سطح پر ایف ڈی آئی کی اولین منزل کے طور پر اس کی کشش کو براہِ راست تقویت دیتا ہے۔"
    }
  },
  {
    id: "fallback-mcit-sdaia-genai-oct27-2026",
    category: "regulatory",
    impact: "High",
    source: "MCIT & SDAIA",
    date: "October 27, 2026",
    url: "https://www.mcit.gov.sa/",
    createdAt: "2026-10-27T08:30:00.000Z",
    title: {
      en: "MCIT and SDAIA Announce New Generative AI Regulations for Tech Enterprises",
      ar: "وزارة الاتصالات وسدايا تعلنان عن تنظيمات جديدة للذكاء الاصطناعي التوليدي لشركات التقنية",
      ur: "وزارتِ مواصلات اور سدايا نے ٹیک کمپنیوں کے لیے جنریٹیو اے آئی کے نئے ضابطے جاری کر دیے"
    },
    summary: {
      en: "MCIT and SDAIA have jointly issued comprehensive regulatory frameworks governing generative AI deployments across local and international tech enterprises operating within the Kingdom.",
      ar: "أصدرت وزارة الاتصالات وتقنية المعلومات وسدايا أطر تنظيمية شاملة تحكم نشر الذكاء الاصطناعي التوليدي عبر شركات التقنية المحلية والدولية العاملة في المملكة.",
      ur: "وزارتِ مواصلات و انفارمیشن ٹیکنالوجی اور سدايا نے مشترکہ طور پر مملکت میں کام کرنے والے مقامی اور بین الاقوامی ٹیک اداروں میں جنریٹیو اے آئی کی تعیناتی کے لیے جامع ضابطہ اخلاق جاری کیا ہے۔"
    },
    aiInsight: {
      en: "Standardized AI ethical principles solidify Saudi Arabia's position as a regional hub for responsible enterprise AI scaling, providing clear operational guardrails.",
      ar: "المعايير المعتمدة لأخلاقيات الذكاء الاصطناعي ترسخ مكانة المملكة كمركز إقليمي لنمو الذكاء الاصطناعي المسؤول للشركات وتوفر إرشادات واضحة.",
      ur: "اے آئی کے اخلاقی اصولوں کا نفاذ سعودی عرب کو ذمہ دارانہ انٹرپرائز اے آئی کا علاقائی مرکز بناتا ہے اور کاروباری اداروں کو واضح آپریشنل گائیڈ لائنز فراہم کرتا ہے۔"
    }
  },
  {
    id: "fallback-tourism-ecotourism-oct27-2026",
    category: "opportunity",
    impact: "High",
    source: "Ministry of Tourism",
    date: "October 27, 2026",
    url: "https://mt.gov.sa/",
    createdAt: "2026-10-27T09:00:00.000Z",
    title: {
      en: "Ministry of Tourism Introduces Flexible Hospitality Licensing Framework to Boost Ecotourism",
      ar: "وزارة السياحة تقدم إطار ترخيص ضيافة مرن لتعزيز السياحة البيئية",
      ur: "وزارتِ سیاحت نے ایکوٹورازم کے فروغ کے لیے لچکدار ہاسپیٹلٹی لائسنسنگ فریم ورک کا اعلان کر دیا"
    },
    summary: {
      en: "The Ministry of Tourism introduced a simplified, expedited licensing pathway for boutique and eco-friendly hospitality developments located in designated rural and historical heritage zones.",
      ar: "طرحت وزارة السياحة مسار ترخيص مبسط وسريع لمشاريع الضيافة البيئية والتراثية الواقعة في المناطق الريفية والتاريخية المعتمدة.",
      ur: "وزارتِ سیاحت نے دیہی اور تاریخی ورثے کے علاقوں میں ماحول دوست اور بوتیک ہاسپیٹلٹی پروجیکٹس کے لیے آسان اور تیز رفتار لائسنسنگ کا طریقہ کار متعارف کرایا ہے۔"
    },
    aiInsight: {
      en: "This regulatory incentive accelerates localized community hospitality investments, distributing tourism revenue beyond Riyadh and Jeddah to secondary cultural destinations.",
      ar: "يحفز هذا الإجراء التنظيمي استثمارات الضيافة المجتمعية المحلية ويوجه عوائد السياحة خارج الرياض وجدة إلى الوجهات الثقافية الثانوية.",
      ur: "یہ ریگولیٹری اقدام مقامی کمیونٹی ہاسپیٹلٹی سرمایہ کاری کو متحرک کرتا ہے اور سیاحتی آمدنی کو ریاض اور جدہ سے آگے دیگر ثقافتی مقامات تک پھیلاتا ہے۔"
    }
  },
  {
    id: "fallback-spl-financial-fairplay-oct27-2026",
    category: "sports",
    impact: "High",
    source: "Saudi Pro League (SPL) / MOS",
    date: "October 27, 2026",
    url: "https://spl.com.sa/",
    createdAt: "2026-10-27T09:30:00.000Z",
    title: {
      en: "Roshn Saudi League Implements New Financial Fair Play Controls Ahead of Transfer Window",
      ar: "دوري روشن السعودي يطبق ضوابط اللعب المالي النظيف الجديدة قبل فترة الانتقالات",
      ur: "روشن سعودی لیگ نے ٹرانسفر ونڈو سے قبل نئے فنانشل فیئر پلے کنٹرولز نافذ کر دیے"
    },
    summary: {
      en: "The Saudi Pro League board enacted updated financial governance protocols and squad cost-monitoring frameworks to guarantee long-term economic sustainability for all participant clubs.",
      ar: "اعتمد مجلس إدارة دوري المحترفين السعودي بروتوكولات حوكمة مالية محدثة وأطر مراقبة تكاليف الفرق لضمان الاستدامة الاقتصادية طويلة الأجل لجميع الأندية.",
      ur: "سعودی پرو لیگ بورڈ نے تمام شریک کلبوں کے لیے طویل مدتی معاشی استحکام کو یقینی بنانے کے لیے سخت مالیاتی کنٹرولز اور اسکواڈ لاگت مانیٹرنگ پروٹوکول نافذ کیے ہیں۔"
    },
    aiInsight: {
      en: "As the league expands internationally, this regulatory rigor establishes Saudi clubs as sustainable, commercially self-funded sports entities ahead of the 2034 FIFA World Cup build-up.",
      ar: "مع استمرار التوسع العالمي للدوري، تعزز هذه الصرامة التنظيمية مكانة الأندية السعودية ككيانات رياضية مستدامة وقادرة على النمو التجاري الذاتي.",
      ur: "جیسے جیسے لیگ عالمی سطح پر پھیل رہی ہے، یہ ریگولیٹری سختی 2034 کے فیفا ورلڈ کپ کی تیاری کے تناظر میں سعودی کلبوں کو خود کفیل تجارتی ادارے بناتی ہے۔"
    }
  },
  {
    id: "fallback-moe-ai-curriculum-oct27-2026",
    category: "education",
    impact: "High",
    source: "Ministry of Education",
    date: "October 27, 2026",
    url: "https://moe.gov.sa/",
    createdAt: "2026-10-27T10:00:00.000Z",
    title: {
      en: "Ministry of Education Rolls Out AI-Driven Curriculum Integration Across Higher Education",
      ar: "وزارة التعليم تطرح دمج المناهج المدعومة بالذكاء الاصطناعي في التعليم العالي",
      ur: "وزارتِ تعلیم نے اعلیٰ تعلیم کے شعبے میں اے آئی پر مبنی نصاب کے انضمام کا آغاز کر دیا"
    },
    summary: {
      en: "The Ministry of Education initiated a mandatory rollout of AI-centric competency modules across premier national universities, modernizing undergraduate programs for the digital economy.",
      ar: "بدأت وزارة التعليم طرحاً إلزامياً لوحدات الكفاءة التي تركز على الذكاء الاصطناعي عبر الجامعات الوطنية الرائدة، لتحديث برامج البكالوريوس للاقتصاد الرقمي.",
      ur: "وزارتِ تعلیم نے ڈیجیٹل معیشت کے لیے انڈرگریجویٹ پروگراموں کو جدید بنانے کے لیے سرکردہ قومی یونیورسٹیوں میں اے آئی پر مبنی قابلیت کے ماڈیولز کا لازمی نفاذ شروع کر دیا ہے۔"
    },
    aiInsight: {
      en: "Aligning human capital development with national industrial transformation strategies directly resolves talent bottlenecks in Saudi Arabia's burgeoning technology sectors.",
      ar: "إن مواءمة تنمية رأس المال البشري مع استراتيجيات التحول الصناعي الوطني تعالج بشكل مباشر فجوات الكفاءات في قطاعات التقنية المتنامية بالمملكة.",
      ur: "انسانی وسائل کی ترقی کو قومی صنعتی تبدیلی کی حکمت عملیوں کے ساتھ ہم آہنگ کرنے سے سعودی عرب کے ابھرتے ہوئے ٹیکنالوجی شعبوں میں ہنر مند افراد کی کمی دور ہو گی۔"
    }
  },
  {
    id: "fallback-sama-liquidity-framework-oct27-2026",
    category: "macro",
    impact: "High",
    source: "Saudi Central Bank (SAMA)",
    date: "October 27, 2026",
    url: "https://www.sama.gov.sa/",
    createdAt: "2026-10-27T10:30:00.000Z",
    title: {
      en: "SAMA Introduces Advanced Liquidity Framework for Digital Banking and FinTechs",
      ar: "البنك المركزي السعودي (ساما) يقدم إطار سيولة متقدم للبنوك الرقمية والتقنية المالية",
      ur: "ساما نے ڈیجیٹل بینکنگ اور فن ٹیکس کے لیے جدید لیکویڈیٹی فریم ورک متعارف کرا دیا"
    },
    summary: {
      en: "The Saudi Central Bank (SAMA) released an updated regulatory framework tailored for digital-first financial institutions, enhancing consumer protection and liquidity buffers.",
      ar: "أصدر البنك المركزي السعودي (ساما) إطاراً تنظيمياً مُحدثاً مصمماً خصيصاً للمؤسسات المالية الرقمية أولاً، مما يعزز حماية المستهلك واحتياطيات السيولة.",
      ur: "سعودی سینٹرل بینک (ساما) نے ڈیجیٹل فرسٹ مالیاتی اداروں کے لیے تیار کردہ ایک تازہ ترین ریگولیٹری فریم ورک جاری کیا ہے، جس سے صارفین کے تحفظ اور لیکویڈیٹی بفرز میں بہتری آئی ہے۔"
    },
    aiInsight: {
      en: "By fortifying financial system resilience, SAMA fosters a secure sandbox environment that accelerates innovation while safeguarding national monetary stability.",
      ar: "من خلال تعزيز مرونة النظام المالي، يعزز البنك المركزي بيئة تجريبية آمنة تسرع الابتكار مع حماية الاستقرار النقدي الوطني.",
      ur: "مالیاتی نظام کے استحکام کو مضبوط بناتے ہوئے، ساما ایک محفوظ ریگولیٹری ماحول فراہم کرتا ہے جو قومی مالیاتی استحکام کے ساتھ جدت کو تیز کرتا ہے۔"
    }
  },
  {
    id: "fallback-hrsd-expat-mobility-oct27-2026",
    category: "residency",
    impact: "Medium",
    source: "HRSD / Qiwa",
    date: "October 27, 2026",
    url: "https://qiwa.sa/",
    createdAt: "2026-10-27T11:00:00.000Z",
    title: {
      en: "HRSD and Qiwa Platform Launch Flexible Expat Mobility Program for Specialized Sectors",
      ar: "وزارة الموارد البشرية ومنصة قوى تطلقان برنامج التنقل المرن للوافدين للقطاعات المتخصصة",
      ur: "وزارتِ انسانی وسائل اور قوی پلیٹ فارم نے خصوصی شعبوں کے لیے لچکدار غیر ملکی نقل و حرکت کا پروگرام شروع کر دیا"
    },
    summary: {
      en: "HRSD, in coordination with the Qiwa platform, has updated contractual mobility guidelines for high-skill expatriate professionals, improving labor market agility.",
      ar: "قامت وزارة الموارد البشرية والتنمية الاجتماعية، بالتنسيق مع منصة قوى، بتحديث إرشادات التنقل التعاقدي للمهنيين الوافدين ذوي المهارات العالية، مما يحسن مرونة سوق العمل.",
      ur: "وزارتِ انسانی وسائل و سماجی ترقی نے قوی پلیٹ فارم کے ساتھ مل کر اعلیٰ ہنر مند غیر ملکی پیشہ ور افراد کے لیے معاہدے کی نقل و حرکت کی گائیڈ لائنز کو اپ ڈیٹ کیا ہے، جس سے لیبر مارکیٹ کی لچک میں بہتری آئی ہے۔"
    },
    aiInsight: {
      en: "This policy adjustment enhances labor market dynamism, attracting world-class talent by offering transparent, flexible contractual terms within competitive industries.",
      ar: "هذا التعديل في السياسة يعزز ديناميكية سوق العمل، مما يجذب المواهب العالمية من خلال تقديم شروط تعاقدية شفافة ومرنة داخل الصناعات التنافسية.",
      ur: "یہ پالیسی ایڈجسٹمنٹ لیبر مارکیٹ کی حرکیات کو بڑھاتی ہے، اور مسابقتی صنعتوں کے اندر شفاف اور لچکدار معاہدے کی شرائط پیش کر کے بین الاقوامی ہنرمندوں کو راغب کرتی ہے۔"
    }
  },
  {
    id: "fallback-sama-open-banking-oct26-2026",
    category: "macro",
    impact: "High",
    source: "Saudi Central Bank (SAMA)",
    date: "October 26, 2026",
    url: "https://www.sama.gov.sa/",
    createdAt: "2026-10-26T08:00:00.000Z",
    title: {
      en: "SAMA Introduces Open Banking Regulatory Sandboxes for FinTech Startups",
      ar: "البنك المركزي السعودي (ساما) يطلق البيئة التجريبية للخدمات المصرفية المفتوحة لشركات التقنية المالية",
      ur: "سعودی سینٹرل بینک (ساما) نے فین ٹیک اسٹارٹ اپس کے لیے اوپن بینکنگ ریگولیٹری سینڈ باکس کا اجرا کر دیا"
    },
    summary: {
      en: "The Saudi Central Bank (SAMA) has officially launched an expanded regulatory sandbox framework for Open Banking APIs, accelerating direct corporate and consumer financial integration across domestic and international banking networks.",
      ar: "أطلق البنك المركزي السعودي (ساما) رسمياً إطاراً تنظيمياً موسعاً للبيئة التجريبية لواجهات برمجة التطبيقات المصرفية المفتوحة، مما يسرع التكامل المالي للمنشآت والأفراد عبر شبكات البنوك المحلية والدولية.",
      ur: "سعودی سینٹرل بینک نے اوپن بینکنگ کے تحت نیا فریم ورک جاری کیا ہے جس سے کاروباری اداروں اور شہریوں کے لیے ڈیجیٹل بینکنگ انٹیگریشن مزید آسان اور فوری ہو جائے گی۔"
    },
    aiInsight: {
      en: "Expanded Open Banking frameworks lower operational overhead for emerging FinTech enterprises and stimulate foreign venture capital funding across the Kingdom's financial sector.",
      ar: "يسهم توسيع أطر المصرفية المفتوحة في خفض التكاليف التشغيلية لشركات التقنية المالية الناشئة وجذب الاستثمارات الجريئة الأجنبية إلى القطاع المالي السعودي.",
      ur: "اوپن بینکنگ فریم ورک سے فین ٹیک کمپنیوں کے اخراجات میں کمی آئے گی اور سعودی مالیاتی شعبے میں بیرونی سرمایہ کاری کو زبردست فروغ ملے گا۔"
    }
  },
  {
    id: "fallback-mcit-sdaia-ai-framework-oct26-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Communications & Information Technology (MCIT / SDAIA)",
    date: "October 26, 2026",
    url: "https://www.mcit.gov.sa/",
    createdAt: "2026-10-26T07:45:00.000Z",
    title: {
      en: "MCIT & SDAIA Announce Next-Gen Regulatory Framework for Sovereign AI Infrastructure",
      ar: "وزارة الاتصالات وسدايا تعلنان الإطار التنظيمي المحدث للبنية التحتية للذكاء الاصطناعي السيادي",
      ur: "وزارتِ مواصلات اور سدايا کا خود مختار اے آئی انفراسٹرکچر کے لیے نئے ریگولیٹری فریم ورک کا اعلان"
    },
    summary: {
      en: "MCIT and the Saudi Data & AI Authority (SDAIA) released comprehensive regulatory guidelines governing national sovereign AI clusters, high-performance computing datacenters, and secure enterprise model fine-tuning.",
      ar: "أصدرت وزارة الاتصالات وتكنولوجيا المعلومات والهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) دليلاً تنظيمياً شاملاً يحكم مراكز الحوسبة فائقة الأداء ونماذج الذكاء الاصطناعي السيادية.",
      ur: "وزارت مواصلات اور سدايا نے ملک بھر میں اے آئی ڈیٹا سینٹرز اور ہائی پرفارمنس کمپیوٹنگ کے لیے جدید ضوابط کا اجرا کیا۔"
    },
    aiInsight: {
      en: "Sovereign compute regulations provide legal certainty for hyperscalers and international enterprise tech firms expanding regional headquarters in Riyadh.",
      ar: "توفر ضوابط الحوسبة السيادية بيئة تشريعية جاذبة لكبرى شركات التقنية العالمية لتوسيع مقارها الإقليمية في الرياض.",
      ur: "اس پالیسی سے بین الاقوامی ٹیک کمپنیوں کو ریاض میں اپنے دفاتر قائم کرنے کے لیے قانونی تحفظ اور سہولیات حاصل ہوں گی۔"
    }
  },
  {
    id: "fallback-tourism-giga-licensing-oct26-2026",
    category: "opportunity",
    impact: "High",
    source: "Ministry of Tourism (MT: visitsaudi.com)",
    date: "October 26, 2026",
    url: "https://www.mt.gov.sa/",
    createdAt: "2026-10-26T07:15:00.000Z",
    title: {
      en: "Ministry of Tourism Expands Unified Hospitality Licensing for Vision 2030 Destinations",
      ar: "وزارة السياحة توسع نطاق التراخيص الفندقية الموحدة لوجهات ومشاريع رؤية 2030",
      ur: "وزارتِ سیاحت کا ویژن 2030 منصوبوں کے لیے ہوٹل لائسنسنگ کے طریقہ کار کو مزید آسان بنانے کا اعلان"
    },
    summary: {
      en: "The Ministry of Tourism introduced accelerated instant licensing pathways for eco-resorts, boutique heritage properties, and international hotel chains operating across Red Sea, Diriyah, and AlUla destinations.",
      ar: "دشنت وزارة السياحة مسارات ترخيص فورية وميسرة للمنتجعات البيئية والفنادق التراثية والسلاسل الفندقية العالمية في وجهات البحر الأحمر والدرعية والعلا.",
      ur: "سعودی وزارت سیاحت نے بحیرہ احمر، درعیہ اور العلا میں نئے ہوٹلوں اور ریزورٹس کے فوری این او سی اور ڈیجیٹل پرمٹس کی منظوری دے دی۔"
    },
    aiInsight: {
      en: "Streamlined hotel accreditations directly facilitate private capital deployment toward the national target of 150 million annual visitors by 2030.",
      ar: "يسهم تسريع التراخيص الفندقية في تحفيز الاستثمار الخاص لتحقيق مستهدف استقبال 150 مليون زائر سنوياً بحلول عام 2030.",
      ur: "ہاسپیٹلٹی سیکٹر میں فوری اجازت ناموں سے 2030 تک سالانہ 15 کروڑ سیاحوں کا ہدف حاصل کرنے میں مدد ملے گی۔"
    }
  },
  {
    id: "fallback-hrsd-wage-protection-oct24-2026",
    category: "residency",
    impact: "High",
    source: "Ministry of Human Resources and Social Development (HRSD & Qiwa)",
    date: "October 24, 2026",
    url: "https://qiwa.sa/",
    createdAt: "2026-10-24T08:00:00.000Z",
    title: {
      en: "HRSD Implements Enhanced Wage Protection Rules and Instant Expat Contract Amendments via Qiwa",
      ar: "وزارة الموارد البشرية تطبق قواعد حماية الأجور المحدثة وتعديل عقود الوافدين الفوري عبر قوى",
      ur: "وزارتِ انسانی وسائل نے قویٰ پورٹل پر اجرت کے تحفظ کے نئے قواعد اور غیر ملکی ملازمین کے کنٹریکٹ میں فوری ترمیم کا نفاذ کر دیا"
    },
    summary: {
      en: "The Ministry of Human Resources and Social Development (HRSD) rolled out enhanced digital compliance monitoring through the Qiwa platform, permitting instant mutual endorsement of employment contract amendments and streamlining employer mobility for skilled expatriates.",
      ar: "دشنت وزارة الموارد البشرية والتنمية الاجتماعية منظومة الرقابة الرقمية المحدثة عبر منصة قوى، متيحة التوثيق الفوري لتعديلات عقود العمل وتيسير التنقل الوظيفي للكفاءات المهنية الوافدة.",
      ur: "وزارت افرادی قوت و سماجی ترقی نے قویٰ پورٹل پر ڈیجیٹل نگرانی کو مزید بہتر بناتے ہوئے معاہدہ ملازمت میں باہمی ترامیم کی فوری منظوری اور باصلاحیت ملازمین کی ملازمت منتقلی کے عمل کو مزید شفاف اور آسان بنا دیا۔"
    },
    aiInsight: {
      en: "Enhanced digital compliance reduces administrative delays and strengthens labor market transparency, supporting international corporate scaling across the Kingdom.",
      ar: "يساهم تعزيز الامتثال الرقمي في تقليص الإجراءات البيروقراطية ورفع موثوقية سوق العمل السعودي دعماً لنمو الشركات العالمية.",
      ur: "ڈیجیٹل کمپلائنس کے نفاذ سے قانونی پیچیدگیاں ختم ہوں گی اور سعودی لیبر مارکیٹ میں بین الاقوامی کمپنیوں کے لیے کام کرنا مزید آسان ہوگا۔"
    }
  },
  {
    id: "fallback-mofa-digital-attestation-oct24-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Foreign Affairs (MOFA: visa.mofa.gov.sa)",
    date: "October 24, 2026",
    url: "https://visa.mofa.gov.sa/",
    createdAt: "2026-10-24T07:30:00.000Z",
    title: {
      en: "Ministry of Foreign Affairs Launches Unified Digital Consular Portal & Instant Investor Visa Extensions",
      ar: "وزارة الخارجية تطلق المنصة القنصلية الرقمية الموحدة وتمديد تأشيرات المستثمرين الفوري",
      ur: "وزارتِ خارجہ کا متحد ڈیجیٹل قونصلر پورٹل اور سرمایہ کار ویزا کی فوری ڈیجیٹل تجدید کا آغاز"
    },
    summary: {
      en: "Saudi MOFA officially unified foreign consular ratifications, trade delegations endorsements, and multi-entry investor visa extensions into a single automated digital gateway operating 24/7.",
      ar: "وحدت وزارة الخارجية السعودية منظومة التصاديق القنصلية الدولية، وتفويض الوفود التجارية، وتمديد تأشيرات المستثمرين متعددة السفرات عبر بوابة رقمية موحدة تعمل على مدار الساعة.",
      ur: "سعودی وزارت خارجہ نے تجارتی وفود، دستاویزات کی تصدیق اور ملٹی پل انٹری سرمایہ کار ویزوں کی تجدید کو ایک ہی مرکزی پورٹل پر چوبیس گھنٹے دستیاب کر دیا۔"
    },
    aiInsight: {
      en: "Seamless consular processing directly accelerates Foreign Direct Investment (FDI) inflows, eliminating paperwork hurdles for multinational executives and commercial delegations.",
      ar: "يسرع الربط القنصلي الرقمي المباشر تدفقات الاستثمار الأجنبي المباشر ويزيل العقبات الإجرائية أمام التنفيذيين والوفود التجارية.",
      ur: "قونصلر خدمات کی مکمل ڈیجیٹلائزیشن سے غیر ملکی سرمایہ کاروں کو فوری سہولیات ملیں گی اور مملکت میں براہ راست غیر ملکی سرمایہ کاری تیزی سے بڑھے گی۔"
    }
  },
  {
    id: "fallback-mcit-sovereign-cloud-ai-oct24-2026",
    category: "opportunity",
    impact: "High",
    source: "MCIT & CST (cst.gov.sa & sdaia.gov.sa)",
    date: "October 24, 2026",
    url: "https://www.cst.gov.sa/",
    createdAt: "2026-10-24T06:45:00.000Z",
    title: {
      en: "MCIT and SDAIA Announce Next-Phase Sovereign Cloud Frameworks & Enterprise AI Sandbox",
      ar: "وزارة الاتصالات وسدايا تعلنان المرحلة المتقدمة لأطر الحوسبة السحابية السيادية ومختبر الذكاء الاصطناعي",
      ur: "وزارتِ مواصلات اور سدايا کا خود مختار کلاؤڈ کمپیوٹنگ فریم ورک اور انٹرپرائز اے آئی سینڈ باکس کا اعلان"
    },
    summary: {
      en: "The Ministry of Communications & IT (MCIT), CST, and SDAIA launched a regulatory sandbox for sovereign cloud compute deployments and enterprise generative AI integration across government-affiliated corporations.",
      ar: "أطلقت وزارة الاتصالات وهيئة الاتصالات وسدايا بيئة تجريبية تنظيمية لنشر الحوسبة السحابية السيادية ودمج حلول الذكاء الاصطناعي التوليدي في المؤسسات والجهات الحكومية.",
      ur: "وزارت مواصلات، کمیشن اور سدايا نے سرکاری و نجی اداروں میں خودمختار کلاؤڈ کمپیوٹنگ اور جنریٹو اے آئی کو محفوظ طریقے سے نافذ کرنے کے لیے نیا ریگولیٹری فریم ورک جاری کر دیا۔"
    },
    aiInsight: {
      en: "Establishing strict data residency alongside clear AI sandbox protocols positions Saudi Arabia as the regulatory pioneer for safe enterprise AI adoption in the EMEA region.",
      ar: "ترسخ البيئة التنظيمية لحماية البيانات وتطبيقات الذكاء الاصطناعي مكانة المملكة كمركز رائد وموثوق للتقنيات المتقدمة في الشرق الأوسط.",
      ur: "ڈیٹا کی حفاظت اور محفوظ اے آئی ماڈلز کے باضابطہ قوانین سعودی عرب کو مشرق وسطیٰ اور دنیا بھر میں جدید ٹیکنالوجی کا سب سے بڑا مرکز بنائیں گے۔"
    }
  },
  {
    id: "fallback-tourism-boutique-licensing-oct24-2026",
    category: "opportunity",
    impact: "High",
    source: "Ministry of Tourism & Visit Saudi (visitsaudi.com)",
    date: "October 24, 2026",
    url: "https://visitsaudi.com/",
    createdAt: "2026-10-24T06:00:00.000Z",
    title: {
      en: "Ministry of Tourism Introduces Flexible Licensing for Boutique Eco-Resorts & Red Sea Destinations",
      ar: "وزارة السياحة تعتمد تراخيص مرنة للمنتجعات البيئية والوجهات الفاخرة على البحر الأحمر",
      ur: "وزارتِ سیاحت نے بحیرہ احمر اور ایکو ریزورٹس کے لیے لچکدار اور تیز رفتار ہاسپیٹلٹی لائسنسنگ کا اجرا کر دیا"
    },
    summary: {
      en: "The Ministry of Tourism inaugurated a streamlined hospitality permitting framework offering accelerated operational licenses for international developers building boutique resorts across Red Sea and NEOM destinations.",
      ar: "دشنت وزارة السياحة إطاراً تنظيمياً مرناً لمنح تراخيص التشغيل السياحي الفورية لمطوري الضيافة العالميين المنفذين لمنتجعات بيئية فاخرة في وجهات البحر الأحمر ونيوم.",
      ur: "سعودی وزارت سیاحت نے بحیرہ احمر اور نیوم کے پرتعیش اور ماحولیاتی ریزورٹس تیار کرنے والے عالمی ڈویلپرز کے لیے فوری آپریشنل لائسنسنگ پالیسی کا اعلان کر دیا۔"
    },
    aiInsight: {
      en: "Reduced permitting cycles substantially de-risk hospitality capital expenditures, accelerating accommodation inventory ahead of major 2030 international tourism benchmarks.",
      ar: "يسهم تقليص دورة التراخيص في تقليل المخاطر الرأسمالية لقطاع الضيافة ومضاعفة الطاقة الاستيعابية لاستقبال 150 مليون زائر بحلول 2030.",
      ur: "لائسنس کے حصول میں تیزی سے سرمایہ کاروں کو فوری ریلیف ملے گا جس سے 2030 تک 150 ملین سیاحوں کے ہدف کو پورا کرنے میں مدد ملے گی۔"
    }
  },
  {
    id: "fallback-sport-stadium-compliance-oct24-2026",
    category: "sports",
    impact: "High",
    source: "Ministry of Sport & Roshn Saudi League (mos.gov.sa & spl.com.sa)",
    date: "October 24, 2026",
    url: "https://www.spl.com.sa/",
    createdAt: "2026-10-24T05:15:00.000Z",
    title: {
      en: "Ministry of Sport & SPL Finalize Infrastructure Standards for 2034 FIFA World Cup & Asian Cup Venues",
      ar: "وزارة الرياضة ورابطة دوري روشن تعتمدان معايير البنية التحتية لمنشآت كأس العالم 2034 وكأس آسيا",
      ur: "وزارتِ کھیل اور روشن سعودی لیگ نے ورلڈ کپ 2034 اور ایشین کپ اسٹیڈیمز کے انفراسٹرکچر معیار کی منظوری دے دی"
    },
    summary: {
      en: "The Ministry of Sport and SPL finalized binding sustainability and smart-stadium directives for all top-flight venues, aligning arena broadcasting, thermal cooling, and crowd logistics with FIFA 2034 benchmarks.",
      ar: "اعتمدت وزارة الرياضة ورابطة الدوري السعودي المعايير الإلزامية للاستدامة والملاعب الذكية لجميع منشآت دوري روشن، بما يواكب متطلبات فيفا الاستثنائية لاستضافة مونديال 2034.",
      ur: "وزارت کھیل اور سعودی لیگ نے تمام بڑے اسٹیڈیمز میں فیفا 2034 کے عالمی معیارات کے مطابق اسمارٹ کولنگ اور ڈیجیٹل براڈکاسٹنگ سسٹمز کی تنصیب کو لازمی قرار دے دیا۔"
    },
    aiInsight: {
      en: "Modernizing club infrastructure establishes institutional commercial assets capable of generating long-term private equity value beyond matchday ticketing.",
      ar: "تطوير الملاعب يرفع الأصول التجارية للأندية السعودية ويجذب رؤوس الأموال الخاصة لتعزيز الاستدامة المالية للقطاع الرياضي.",
      ur: "اسٹیڈیمز کے عالمی معیار سے سعودی کلبوں کی تجارتی حیثیت مضبوط ہوگی اور نجی سرمایہ کاری میں غیر معمولی اضافہ ممکن ہو سکے گا۔"
    }
  },
  {
    id: "fallback-moe-stem-curricula-oct24-2026",
    category: "education",
    impact: "Medium",
    source: "Ministry of Education (moe.gov.sa)",
    date: "October 24, 2026",
    url: "https://www.moe.gov.sa/",
    createdAt: "2026-10-24T04:30:00.000Z",
    title: {
      en: "Ministry of Education Overhauls Specialized STEM Curricula Across Public Universities",
      ar: "وزارة التعليم تحدث مناهج العلوم والتقنية والهندسة في الجامعات الحكومية لتلبية متطلبات المستقبل",
      ur: "وزارتِ تعلیم نے سرکاری یونیورسٹیوں میں سائنسی و تکنیکی (STEM) نصاب کو جدید معاشی ضروریات کے مطابق تبدیل کر دیا"
    },
    summary: {
      en: "The Ministry of Education approved modernized curricula across national universities integrating AI engineering, clean energy micro-credentials, and quantum computing into undergraduate syllabi.",
      ar: "أقرت وزارة التعليم خططاً دراسية مطورة في الجامعات الوطنية تدمج هندسة الذكاء الاصطناعي، والشهادات المهنية للطاقة المتجددة، والحوسبة الكمية في برامج البكالوريوس.",
      ur: "سعودی وزارت تعلیم نے تمام پبلک یونیورسٹیوں کے نصاب میں مصنوعی ذہانت، قابل تجدید توانائی اور کوانٹم کمپیوٹنگ کی باقاعدہ تدریس کی منظوری دے دی۔"
    },
    aiInsight: {
      en: "Direct curriculum adaptation bridges academic output with national industrial strategies, securing highly qualified Saudi professionals for giga-project tech demands.",
      ar: "مواءمة مخرجات التعليم الجامعي مع الاستراتيجية الصناعية الوطنية تضمن تزويد المشاريع الكبرى بالكوادر الوطنية المؤهلة في المجالات الدقيقة.",
      ur: "تعلیمی نصاب میں جدید تبدیلیوں سے سعودی نوجوانوں کو عالمی منصوبوں میں اعلیٰ عہدوں پر روزگار کے بہترین مواقع میسر آئیں گے۔"
    }
  },
  {
    id: "fallback-hrsd-qiwa-residency-mobility-oct20-2026",
    category: "residency",
    impact: "High",
    source: "Ministry of Human Resources and Social Development (HRSD) & Qiwa (qiwa.sa)",
    date: "October 20, 2026",
    url: "https://qiwa.sa/",
    createdAt: "2026-10-20T08:00:00.000Z",
    title: {
      en: "HRSD Fully Automates Qiwa Expatriate Job Mobility & Instant Iqama Transfer Workflows",
      ar: "وزارة الموارد البشرية تطلق الأتمتة الشاملة للتنقل الوظيفي ونقل الكفالة الفوري عبر منصة قوى",
      ur: "وزارت افرادی قوت و قویٰ پلیٹ فارم پر اقامہ ٹرانسفر اور ملازمت کی فوری منتقلی کے مکمل خودکار نظام کا نفاذ"
    },
    summary: {
      en: "The Ministry of Human Resources and Social Development (HRSD) deployed an upgraded automated verification protocol across the Qiwa portal. Expatriate employees completing fixed-term contracts can now execute employer transfers and digital Iqama sponsorship shifts within minutes, eliminating manual consular approvals while upholding statutory notice periods.",
      ar: "أطلقت وزارة الموارد البشرية والتنمية الاجتماعية بروتوكول التحقق الآلي المطور عبر منصة قوى، متيحة للموظفين الوافدين عند انتهاء عقودهم المحددة نقل خدماتهم وتعديل الكفالة الرقمية بصورة فورية ومؤتمتة مع الالتزام بالمدد النظامية للإشعار.",
      ur: "وزارت انسانی وسائل و سماجی ترقی نے قویٰ پورٹل پر خودکار تصدیق کا نیا نظام فعال کر دیا ہے، جس کے تحت معاہدہ مکمل ہونے پر مقیم ملازمین بغیر کسی دستی تاخیر کے چند منٹوں میں ڈیجیٹل طریقہ کار سے ملازمت اور اقامہ منتقل کر سکتے ہیں۔"
    },
    aiInsight: {
      en: "Real-time contract completion through Qiwa radically reduces bureaucratic friction for international enterprises, elevating Saudi Arabia's labor mobility index and employee rights compliance in line with Vision 2030 talent benchmarks.",
      ar: "يسهم تسريع إجراءات نقل الخدمات عبر قوى في خفض الأعباء الإدارية للشركات الدولية، ورفع تصنيف المملكة في مؤشرات مرونة سوق العمل وحماية حقوق العمالة.",
      ur: "قویٰ پر فوری ٹرانسفر سے کاروباری اداروں اور ملازمین کے درمیان تنازعات کا خاتمہ ہوگا اور سعودی عرب میں ملازمت کے حقوق کا معیار مزید بلند ہوگا۔"
    }
  },
  {
    id: "fallback-sama-open-banking-fintech-licenses-oct19-2026",
    category: "macro",
    impact: "High",
    source: "Saudi Central Bank (SAMA) (sama.gov.sa)",
    date: "October 19, 2026",
    url: "https://www.sama.gov.sa/",
    createdAt: "2026-10-19T09:30:00.000Z",
    title: {
      en: "SAMA Issues Phase 3 Open Banking Directives & Licenses Four Institutional Payment Hubs",
      ar: "البنك المركزي السعودي (ساما) يصدر تعليمات المرحلة الثالثة للمصرفية المفتوحة ويرخص لـ 4 مراكز مدفوعات",
      ur: "سعودی سینٹرل بینک (ساما) کے اوپن بینکنگ فیز 3 کے ضوابط اور 4 نئے ڈیجیٹل پے منٹ ہبز کے لائسنسز کا اجرا"
    },
    summary: {
      en: "The Saudi Central Bank (SAMA) published Phase 3 Regulatory Directives governing Open Banking Payment Initiation Services (PIS). SAMA concurrently authorized four institutional FinTech payment gateways to integrate direct API-level account clearing with commercial banks in the Kingdom, driving non-cash retail transactions above 75%.",
      ar: "أصدر البنك المركزي السعودي (ساما) الإطار التنظيمي للمرحلة الثالثة لخدمات بدء الدفع عبر المصرفية المفتوحة (Open Banking)، مع منح تراخيص لأربعة مراكز تقنية مالية للربط المباشر مع الحسابات المصرفية للبنوك المحلية، لتعزيز المدفوعات الرقمية لتتجاوز 75%.",
      ur: "سعودی سینٹرل بینک (ساما) نے اوپن بینکنگ فیز 3 کا ضابطہ جاری کرتے ہوئے چار نئے فن ٹیک پے منٹ گیٹ ویز کو بینکوں کے ساتھ براہ راست اے پی آئی رابطے کے لائسنس جاری کر دیے ہیں تاکہ ڈیجیٹل ادائیگیوں کا تناسب 75 فیصد سے تجاوز کر سکے۔"
    },
    aiInsight: {
      en: "Expanding open banking architecture unlocks direct account-to-merchant settlements, bypassing foreign credit card transaction rails and drastically lowering merchant payment processing overhead.",
      ar: "يدعم تفعيل خدمات بدء الدفع المباشر خفض تكاليف العمليات للتجار والشركات الناشئة، ويعزز سيادة البنية التحتية للمدفوعات الوطنية السعودية.",
      ur: "اوپن بینکنگ کے ذریعے براہ راست بینک اکاؤنٹ سے ادائیگی کی سہولت فراہم ہونے سے دکانداروں اور کاروباروں کے ٹرانزیکشن اخراجات میں خاطر خواہ کمی آئے گی۔"
    }
  },
  {
    id: "fallback-mofa-gcc-unified-tourist-visa-framework-oct18-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Foreign Affairs (MOFA) & GCC Secretariat (mofa.gov.sa & gcc-sg.org)",
    date: "October 18, 2026",
    url: "https://visa.mofa.gov.sa/",
    createdAt: "2026-10-18T11:00:00.000Z",
    title: {
      en: "MOFA & GCC Finalize Operational Protocol for 'GCC Grand Tours' Unified Multi-State Visa",
      ar: "وزارة الخارجية والأمانة العامة لمجلس التعاون تعتمدان البروتوكول التشغيلي للتأشيرة السياحية الخليجية الموحدة",
      ur: "سعودی وزارتِ خارجہ اور جی سی سی نے متفقہ سیاحتی ویزا 'جی سی سی گرینڈ ٹورز' کا حتمی آپریشنل پروٹوکول منظور کر لیا"
    },
    summary: {
      en: "The Ministry of Foreign Affairs (MOFA), in coordination with GCC interior ministries, finalized the electronic interoperability standards for the 'GCC Grand Tours' unified visa. The system allows holders of a single digital visa to travel freely across all six Gulf Cooperation Council countries for stays exceeding 30 days, unified under Saudi digital border portals.",
      ar: "اعتمدت وزارة الخارجية بالتنسيق مع وزارات الداخلية بدول مجلس التعاون الخليجي المعايير التقنية للتأشيرة الخليجية الموحدة (GCC Grand Tours). تتيح المنظومة للمسافرين زيارة الدول الست عبر تأشيرة رقمية واحدة وإجراءات دخول موحدة ترتبط مباشرة بالمنافذ السعودية.",
      ur: "سعودی وزارت خارجہ اور خلیجی تعاون کونسل (GCC) نے سنگل ویزا اسکیم 'جی سی سی گرینڈ ٹورز' کے لیے تکنیکی نظام مکمل کر لیا ہے۔ اس ڈیجیٹل ویزا کے تحت سیاح بیک وقت تمام 6 خلیجی ممالک میں بغیر الگ ویزا لیے 30 دن سے زیادہ قیام کر سکیں گے۔"
    },
    aiInsight: {
      en: "Unified GCC border mobility replicates Schengen-style travel convenience, substantially boosting international tourist itineraries that bundle Saudi mega-events with regional Gulf stopovers.",
      ar: "يسهم تسهيل التنقل الموحد بين دول الخليج في جذب ملايين السياح الإضافيين وربط الفعاليات الكبرى في الرياض والعلا مع الوجهات الخليجية الأخرى.",
      ur: "شینگن طرز کا یہ ویزا خطے میں بین الاقوامی سیاحت کو بے مثال فروغ دے گا اور سعودی عرب کے سیاحتی و ثقافتی میلوں میں آنے والوں کی تعداد میں ریکارڈ اضافہ کرے گا۔"
    }
  },
  {
    id: "fallback-mcit-cst-ai-datacenter-expansion-oct17-2026",
    category: "opportunity",
    impact: "High",
    source: "Ministry of Communications and Information Technology (MCIT) (mcit.gov.sa)",
    date: "October 17, 2026",
    url: "https://www.mcit.gov.sa/",
    createdAt: "2026-10-17T12:00:00.000Z",
    title: {
      en: "MCIT Inks SAR 18B Strategic Infrastructure Pact for Tier-4 AI Sovereign Superclusters",
      ar: "وزارة الاتصالات وهيئة الاتصالات توقعان اتفاقيات بنية تحتية رقمية وحوسبة سحابية بـ 18 مليار ريال",
      ur: "سعودی وزارتِ مواصلات اور سی ایس ٹی کے 18 ارب ریال مالیت کے جدید ترین اے آئی سپر کلسٹرز معاہدوں پر دستخط"
    },
    summary: {
      en: "The Ministry of Communications and Information Technology (MCIT) and the Communications, Space and Technology Commission (CST) announced SAR 18 billion in private-public partnerships to build high-density AI data centers in Riyadh, Dammam, and NEOM. The infrastructure guarantees sovereign compute for Arabic LLM training and global cloud hosting.",
      ar: "أعلنت وزارة الاتصالات وتقنية المعلومات وهيئة الاتصالات والفضاء والتقنية عن حزمة استثمارات بقيمة 18 مليار ريال لتشييد مراكز بيانات فائقة القدرة للذكاء الاصطناعي في الرياض والدمام ونيوم، بهدف توفير قدرات حوسبة سيادية وتدريب النماذج اللغوية الكبيرة.",
      ur: "سعودی وزارتِ مواصلات و انفارمیشن ٹیکنالوجی اور سی ایس ٹی نے ریاض، دمام اور نیوم میں جدید ترین اے آئی ڈیٹا سینٹرز بنانے کے لیے 18 ارب ریال کے شراکت داری معاہدوں کا اعلان کیا ہے تاکہ عربی اے آئی ماڈلز اور کلاؤڈ کمپیوٹنگ کو فروغ ملے۔"
    },
    aiInsight: {
      en: "Direct domestic hyperscaler investment solidifies Saudi Arabia's leadership as the Middle East's primary digital computing hub, safeguarding data sovereignty and driving regional tech talent retention.",
      ar: "تؤسس هذه الاستثمارات الكبرى ريادة المملكة كمركز إقليمي أول للحوسبة والذكاء الاصطناعي، مع ضمان حماية البيانات واستقطاب شركات التكنولوجيا العالمية.",
      ur: "ان ڈیٹا سینٹرز کی تعمیر سے سعودی عرب خطے کا سب سے بڑا ڈیجیٹل کمپیوٹیشن مرکز بن جائے گا اور مقامی ٹیکنالوجی کمپنیوں کو عالمی معیار کی تیز رفتار کلاؤڈ سروسز میسر آئیں گی۔"
    }
  },
  {
    id: "fallback-tourism-hospitality-workforce-saudization-oct16-2026",
    category: "lifestyle",
    impact: "Medium",
    source: "Ministry of Tourism (MT) & Saudi Tourism Authority (mt.gov.sa)",
    date: "October 16, 2026",
    url: "https://mt.gov.sa/",
    createdAt: "2026-10-16T10:00:00.000Z",
    title: {
      en: "Ministry of Tourism Expands Unified Licensing Portal & Allocates SAR 1.2B Hospitality Training Fund",
      ar: "وزارة السياحة توسع بوابة التراخيص الموحدة وتخصص 1.2 مليار ريال لبرامج تدريب وتأهيل الكوادر السياحية",
      ur: "سعودی وزارتِ سیاحت نے یونیفائیڈ لائسنسنگ پورٹل کی توسیع اور مہمان نوازی کے شعبے کے لیے 1.2 ارب ریال فنڈ کا اعلان کیا"
    },
    summary: {
      en: "The Ministry of Tourism introduced instant licensing for boutique resorts and cultural heritage lodges across Taif, Al-Ahsa, and Aseer via tlp.sa. The Ministry also deployed a SAR 1.2 billion human capital endowment to train over 50,000 national hospitality managers ahead of major 2026-2027 regional winter festivals.",
      ar: "أطلقت وزارة السياحة خدمة إصدار التراخيص الفورية للمنتجعات الريفية والنزل التراثية في الطائف والأحساء وعسير عبر بوابة التراخيص الموحدة (tlp.sa)، وخصصت صندوقاً بقيمة 1.2 مليار ريال لتدريب 50 ألف كادر وطني في قطاع الضيافة استعداداً لمواسم الشتاء.",
      ur: "وزارتِ سیاحت نے طائف، الاحساء اور عسیر میں ریزورٹس اور ثقافتی لاجز کے لیے فوری آن لائن لائسنسنگ کا آغاز کیا ہے، ساتھ ہی 50 ہزار سعودی نوجوانوں کو عالمی معیار کی مہمان نوازی کی تربیت دینے کے لیے 1.2 ارب ریال مختص کیے ہیں۔"
    },
    aiInsight: {
      en: "Rapid permitting combined with localized talent development prevents luxury hospitality supply bottlenecks as secondary Saudi tourism destinations capture expanding eco-travel and family leisure demand.",
      ar: "تسهيل تراخيص المشروعات السياحية وتدريب الكفاءات الوطنية يمنع حدوث نقص في معايير الضيافة الفاخرة مع تزايد الإقبال على وجهات السياحة البيئية في مختلف مناطق المملكة.",
      ur: "لائسنس کے آسان حصول اور نوجوانوں کی تربیت سے سعودی عرب کے نئے تفریحی اور سیاحتی مقامات پر بین الاقوامی معیار کی سہولیات کی فراہمی ممکن ہوگی۔"
    }
  },
  {
    id: "fallback-moe-study-in-saudi-international-scholarships-oct14-2026",
    category: "education",
    impact: "High",
    source: "Ministry of Education (MOE) (moe.gov.sa & studyinsaudi.moe.gov.sa)",
    date: "October 14, 2026",
    url: "https://studyinsaudi.moe.gov.sa/",
    createdAt: "2026-10-14T14:00:00.000Z",
    title: {
      en: "MOE Deploys Spring 2027 Expat Admissions Window on 'Study in Saudi' Unified Platform",
      ar: "وزارة التعليم تفتح نافذة القبول للطلاب الدوليين والمقيمين لفصل ربيع 2027 عبر منصة 'ادرس في السعودية'",
      ur: "وزارتِ تعلیم نے مقیم غیر ملکی طلباء کے لیے اسپرنگ 2027 ایڈمیشن ونڈو 'اسٹڈی ان سعودی' پورٹل پر کھول دی"
    },
    summary: {
      en: "The Saudi Ministry of Education (MOE) officially launched the Spring 2027 application cycle for resident expatriates and international applicants on the 'Study in Saudi' portal. Over 28 public and private universities—including KSU, KFUPM, and KAU—have listed STEM and AI scholarship tracks compliant with the statutory 5% expat admission quota.",
      ar: "أعلنت وزارة التعليم عن فتح باب التقديم لفصل ربيع 2027 للطلاب المقيمين والدوليين عبر بوابة 'ادرس في السعودية'. تشارك 28 جامعة حكومية وأهلية في طرح مقاعد تخصصات العلوم والذكاء الاصطناعي وفق النسبة النظامية المحددة للقبول.",
      ur: "سعودی وزارتِ تعلیم نے 'اسٹڈی ان سعودی' پورٹل پر مقیم غیر ملکی اور بین الاقوامی طلباء کے لیے بہار 2027 کے داخلوں کا باقاعدہ اعلان کر دیا ہے۔ 28 سے زائد سرکاری اور نجی جامعات میں 5 فیصد کوٹہ کے تحت انجینئرنگ، کمپیوٹر سائنس اور اے آئی کے شعبوں میں نشستیں فراہم کی گئی ہیں۔"
    },
    aiInsight: {
      en: "Integrating expat admissions into a centralized, transparent platform with published Mawzoonah cutoffs streamlines the transition from local secondary schools to premier domestic higher education institutions.",
      ar: "يسهم توحيد إجراءات القبول للوافدين عبر منصة مركزية وتوضيح نسب الموزونة في تسهيل استقطاب المتميزين من خريجي المدارس الثانوية بالمملكة وإلحاقهم بالجامعات المرموقة.",
      ur: "داخلے کے مرکزی نظام اور موزونہ کی واضح شرائط سے سعودی عرب میں مقیم تارکین وطن کے بچوں کے لیے اعلیٰ تعلیمی اداروں میں داخلہ لینا انتہائی شفاف اور آسان ہو گیا ہے۔"
    }
  },
  {
    id: "fallback-mos-spl-winter-transfer-cap-oct11-2026",
    category: "sports",
    impact: "High",
    source: "Roshn Saudi League (SPL) & MOS (spl.com.sa & mos.gov.sa)",
    date: "October 11, 2026",
    url: "https://www.spl.com.sa/",
    createdAt: "2026-10-11T13:00:00.000Z",
    title: {
      en: "SPL & Ministry of Sport Enforce New Financial Sustainability Framework Ahead of Winter Window",
      ar: "رابطة دوري روشن ووزارة الرياضة تعتمدان اللائحة التنفيذية للاستدامة المالية وسقف الرواتب للأندية",
      ur: "روشن سعودی لیگ اور وزارت کھیل کا ونٹر ٹرانسفر ونڈو کے لیے مالیاتی پائیداری اور تنخواہوں کی حد کے نئے ضوابط کا نفاذ"
    },
    summary: {
      en: "The Roshn Saudi League (SPL) Board of Directors, in collaboration with the Ministry of Sport, instituted updated Financial Sustainability regulations. The mandates establish dynamic squad expenditure limits, debt solvency ratios, and audited corporate balance sheets for all top-flight clubs ahead of the upcoming winter transfer market.",
      ar: "اعتمد مجلس إدارة رابطة الدوري السعودي للمحترفين بالتنسيق مع وزارة الرياضة لائحة الاستدامة المالية المحدثة، والتي تفرض سقوفاً متوازنة للإنفاق على التعاقدات ونسب المديونية، لضمان الكفاءة المالية والحوكمة لجميع أندية دوري روشن قبل الانتقالات الشتوية.",
      ur: "روشن سعودی لیگ اور وزارت کھیل نے ونٹر ٹرانسفر سیزن سے قبل کلبوں کے لیے مالیاتی پائیداری کے سخت قوانین نافذ کر دیے ہیں تاکہ کھلاڑیوں کی خریداری اور تنخواہوں میں توازن برقرار رہے اور کلب قرضوں کے بوجھ سے محفوظ رہیں۔"
    },
    aiInsight: {
      en: "Enforcing rigorous financial governance aligns the Saudi Pro League with European UEFA Financial Fair Play benchmarks, protecting long-term club valuations and fostering disciplined private investor confidence.",
      ar: "تطبيق قواعد الاستدامة المالية يعزز احترافية الدوري السعودي وفق المعايير العالمية لليويفا، ويحمي استثمارات القطاع الخاص في الأندية المخصصة حديثاً.",
      ur: "مالیاتی ضوابط کی سختی سے پابندی سعودی فٹبال کو یورپی معیار کے برابر لائے گی اور نجی شعبے کی سرمایہ کاری کے تحفظ کو یقینی بنائے گی۔"
    }
  },
  {
    id: "fallback-misa-rhq-license-milestone-oct08-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Investment (MISA) (misa.gov.sa)",
    date: "October 8, 2026",
    url: "https://misa.gov.sa/",
    createdAt: "2026-10-08T11:00:00.000Z",
    title: {
      en: "MISA Confirms 650+ Global Multinational HQs Operational in Riyadh Under 30-Year Tax Incentive",
      ar: "وزارة الاستثمار تؤكد تشغيل أكثر من 650 مقراً إقليمياً لشركات عالمية في الرياض مع حزمة الإعفاء الضريبي",
      ur: "وزارتِ سرمایہ کاری کا اعلان: 30 سالہ ٹیکس چھوٹ کے تحت ریاض میں 650 سے زائد عالمی کمپنیوں کے علاقائی ہیڈکوارٹرز مکمل فعال"
    },
    summary: {
      en: "The Ministry of Investment (MISA) revealed that more than 650 multinational corporations have officially relocated and established their regional headquarters in Riyadh. Benefiting from the Kingdom's 30-year zero percent corporate income tax and zero percent withholding tax incentive program, participating enterprises have generated over 15,000 specialized executive positions.",
      ar: "أعلنت وزارة الاستثمار عن وصول عدد الشركات العالمية التي افتتحت مقارها الإقليمية في الرياض إلى أكثر من 650 شركة، مستفيدة من حزمة الحوافز الضريبية الممتدة لـ 30 عاماً (صفر بالمائة ضريبة دخل وخصم استقطاع)، مما ساهم في خلق أكثر من 15 ألف وظيفة قيادية متخصصة.",
      ur: "سعودی وزارتِ سرمایہ کاری کے مطابق 650 سے زائد ملٹی نیشنل کارپوریشنز نے اپنے علاقائی دفاتر ریاض منتقل کر لیے ہیں، جنہیں 30 سال کے لیے انکم ٹیکس اور ودہولڈنگ ٹیکس سے مکمل چھوٹ حاصل ہے، جس سے ہزاروں اعلیٰ ملازمتیں پیدا ہوئی ہیں۔"
    },
    aiInsight: {
      en: "Surpassing the initial 500-firm milestone confirms Riyadh's ascendancy as the premier corporate decision-making nexus in the Middle East, generating compounding commercial real estate and business services velocity.",
      ar: "تجاوز المستهدفات الأولية للمقار الإقليمية يرسخ الرياض كعاصمة القرار الاقتصادي والتجاري في الشرق الأوسط، وينعش قطاعات العقارات التجارية والخدمات المهنية.",
      ur: "ریاض میں عالمی ہیڈکوارٹرز کی اس تاریخی تعداد سے سعودی عرب مشرق وسطیٰ کا بنیادی کاروباری و مالیاتی مرکز بن چکا ہے جس سے معاشی سرگرمیوں میں غیر معمولی تیزی آئی ہے۔"
    }
  },
  {
    id: "fallback-neom-the-line-phase1-rail-milestone-oct05-2026",
    category: "opportunity",
    impact: "High",
    source: "NEOM Media Center (neom.com)",
    date: "October 5, 2026",
    url: "https://www.neom.com/",
    createdAt: "2026-10-05T09:00:00.000Z",
    title: {
      en: "NEOM Completes Subterranean High-Speed Rail Spine Tunnels for THE LINE Ahead of Schedule",
      ar: "نيوم تعلن اكتمال حفر شبكة أنفاق قطار فائق السرعة 'ذا لاين' تحت الأرض متقدمة عن الجدول الزمني",
      ur: "نیوم نے 'دی لائن' کے زیر زمین تیز رفتار ریلوے ٹنلز کی کھدائی مقررہ وقت سے پہلے کامیابی سے مکمل کر لی"
    },
    summary: {
      en: "NEOM engineering leadership announced the completion of primary tunneling works for the high-speed subterranean mobility spine serving THE LINE. Operating entirely on 100% renewable energy, the transit corridor will connect the coastal city with the mountain district and NEOM Bay Airport within a 20-minute maximum transit window.",
      ar: "أعلنت إدارة الهندسة في نيوم عن استكمال الأعمال الإنشائية الرئيسية لحفر شبكة أنفاق النقل السريع تحت الأرض لمشروع 'ذا لاين'. تعتمد المنظومة بالكامل على الطاقة المتجددة 100%، لربط المدينة الساحلية بالمناطق الجبلية ومطار خليج نيوم في زمن قياسي لا يتجاوز 20 دقيقة.",
      ur: "نیوم پروجیکٹ کی انتظامیہ نے 'دی لائن' کے نیچے بننے والی زیر زمین ریلوے سرنگوں کی کھدائی مکمل کر لی ہے۔ 100 فیصد ماحول دوست توانائی پر چلنے والی یہ ٹرین پورے شہر کے مختلف حصوں اور ایئرپورٹ کے درمیان سفر کو محض 20 منٹ میں طے کرے گی۔"
    },
    aiInsight: {
      en: "Completing critical subterranean infrastructure transitions THE LINE into active above-ground modular construction, demonstrating concrete engineering delivery on Saudi Arabia's flagship Vision 2030 giga-project.",
      ar: "يمثل إنجاز البنية التحتية للنقل تحت الأرض انتقال مشروع 'ذا لاين' إلى مراحل البناء المعياري فوق الأرض، مؤكداً دقة الإنجاز الهندسي لمشاريع رؤية 2030 الكبرى.",
      ur: "زیر زمین ٹرانسپورٹیشن سسٹم کی کامیاب تکمیل کے بعد 'دی لائن' کی تعمیر اب اگلے اہم مرحلے میں داخل ہو گئی ہے جو سعودی وژن 2030 کے عزم کا واضح ثبوت ہے۔"
    }
  },
  {
    id: "fallback-mos-spl-privatization-phase2-oct02-2026",
    category: "sports",
    impact: "High",
    source: "Ministry of Sport (MOS) & Roshn Saudi League (SPL) (mos.gov.sa & spl.com.sa)",
    date: "October 2, 2026",
    url: "https://www.spl.com.sa/",
    createdAt: "2026-10-02T14:00:00.000Z",
    title: {
      en: "Ministry of Sport & SPL Launch Phase 2 of Sports Club Privatization: Six Clubs Approved for Corporate Bidding & Foreign Ownership",
      ar: "وزارة الرياضة ورابطة الدوري السعودي تطلقان المرحلة الثانية لتخصيص الأندية: طرح 6 أندية للمستثمرين المحليين والدوليين",
      ur: "سعودی وزارتِ کھیل اور روشن سعودی لیگ کا کلب نجکاری کے دوسرے مرحلے کا آغاز: 6 مزید فٹ بال کلبوں کے لیے سرمایہ کاری کے ٹینڈرز جاری"
    },
    summary: {
      en: "The Ministry of Sport (MOS), in coordination with the Roshn Saudi League (SPL) and the National Center for Privatization (NCP), officially initiated Phase 2 of the Sports Club Privatization Project. Six additional clubs across the Saudi Pro League and First Division—including Al-Shabab, Al-Ettifaq, Al-Fateh, Al-Taawoun, Al-Riyadh, and Al-Fayha—are now opened for commercial bidding, private equity stakes, and institutional corporate ownership pursuant to Vision 2030 sports sector commercialization targets.",
      ar: "أعلنت وزارة الرياضة بالتنسيق مع رابطة الدوري السعودي للمحترفين (SPL) والمركز الوطني للتخصيص عن بدء المرحلة الثانية من مشروع الاستثمار والتخصيص للأندية الرياضية. شمل الطرح 6 أندية في دوري المحترفين والدرجة الأولى (الشباب، الاتفاق، الفتح، التعاون، الرياض، الفيحاء) للاستحواذ المؤسسي وفتح باب الاستثمار الأجنبي المباشر بما يواكب مستهدفات رؤية السعودية 2030 لرفع القيمة السوقية للدوري.",
      ur: "سعودی وزارتِ کھیل اور روشن سعودی لیگ نے قومی نجکاری مرکز (NCP) کے اشتراک سے اسپورٹس کلبوں کی نجکاری کے فیز 2 کا باضابطہ اعلان کر دیا۔ اس مرحلے میں الشباب، الاتفاق، الفتح، التعاون، الریاض اور الفيحاء سمیت 6 بڑے کلبوں کو نجی کمپنیوں، غیر ملکی سرمایہ کاروں اور بین الاقوامی اداروں کی خریداری کے لیے کھول دیا گیا ہے تاکہ سعودی لیگ کی مارکیٹ ویلیو میں تاریخی اضافہ کیا جا سکے۔"
    },
    aiInsight: {
      en: "Privatizing mid-tier and legacy clubs expands corporate liquidity, accelerates youth academy modernization, and diversifies commercial sponsorship revenues beyond PIF's core four clubs, reinforcing the SPL's trajectory toward becoming a top-five global football league.",
      ar: "يسهم تخصيص أندية الفئة الثانية في تنويع التدفقات الاستثمارية وتطوير الأكاديميات الرياضية بعيداً عن الاعتماد الحصري على صندوق الاستثمارات العامة، مما يعزز التنافسية الفنية والمالية لدوري روشن كأحد أقوى خمسة دوريات عالمياً.",
      ur: "کلبوں کی نجکاری سے نجی شعبے کی سرمایہ کاری بڑھے گی اور اکیڈمیوں کا معیار بلند ہوگا جس سے صرف پی آئی ایف کے 4 بڑے کلبوں پر انحصار ختم ہوگا اور پوری سعودی لیگ بین الاقوامی سطح پر ٹاپ 5 میں شمار ہو سکے گی۔"
    }
  },
  {
    id: "fallback-saff-fifa-stadium-infrastructure-oct02-2026",
    category: "sports",
    impact: "High",
    source: "Saudi Arabian Football Federation (SAFF) & Saudi 2034 Bid Committee (saff.com.sa & saudi2034bid.com)",
    date: "October 2, 2026",
    url: "https://saudi2034bid.com/",
    createdAt: "2026-10-02T10:30:00.000Z",
    title: {
      en: "SAFF & FIFA Finalize Blueprint for 92,000-Seat King Salman International Stadium for FIFA World Cup 2034 Opener",
      ar: "الاتحاد السعودي وفيفا يعتمدان المخطط النهائي لاستاد الملك سلمان الدولي بالرياض بسعة 92 ألف مقعد لافتتاح ونهائي كأس العالم 2034",
      ur: "سعودی فٹبال فیڈریشن اور فیفا نے ورلڈ کپ 2034 کے لیے ریاض میں 92 ہزار نشستوں پر مشتمل شاہ سلمان اسٹیڈیم کے ماسٹر پلان کی منظوری دے دی"
    },
    summary: {
      en: "The Saudi Arabian Football Federation (SAFF), alongside FIFA technical delegation inspectors, ratified the finalized architectural and sustainability masterplan for the King Salman International Stadium in northern Riyadh. Boasting a 92,000-seat capacity, 100% solar self-sufficiency, and direct connection to the Riyadh Metro Green Line, the iconic arena is designated to host the Opening Match and Final of the FIFA World Cup 2034, with initial operational test events slated ahead of the AFC Asian Cup 2027.",
      ar: "اعتمد الاتحاد السعودي لكرة القدم بالتنسيق مع وفد الاتحاد الدولي لكرة القدم (فيفا) المخططات الهندسية والبيئية النهائية لاستاد الملك سلمان الدولي شمال الرياض. يتميز الاستاد بطاقة استيعابية تبلغ 92,000 مقعد وأنظمة طاقة شمسية مستدامة بالكامل مع ربط مباشر بقطار الرياض، ليكون الملعب الرئيسي لمباراتي الافتتاح والنهائي في كأس العالم 2034، مع تجارب تشغيلية تمهيدية قبيل كأس آسيا 2027.",
      ur: "سعودی فٹبال فیڈریشن (SAFF) اور فیفا کے معائنہ کاروں نے ریاض کے شمال میں بننے والے شاہ سلمان انٹرنیشنل اسٹیڈیم کے حتمی ڈیزائن اور پائیدار انفراسٹرکچر کی منظوری دے دی ہے۔ 92,000 تماشائیوں کی گنجائش اور مکمل سولر انرجی پر چلنے والا یہ جدید ترین اسٹیڈیم ورلڈ کپ 2034 کے افتتاحی اور فائنل میچز کی میزبانی کرے گا۔"
    },
    aiInsight: {
      en: "Integrating world-class mega-venues with mass transit and high-efficiency thermal cooling infrastructure guarantees optimal fan experience during peak regional fixtures, reinforcing the Kingdom's proven capability to deliver carbon-neutral global sporting spectacles.",
      ar: "يعكس اعتماد استاد الملك سلمان بالمعايير البيئية العالمية ريادة البنية التحتية الرياضية للمملكة وربطها الذكي بشبكات المترو والنقل العام، مما يضمن تنظيم بطولات كروية استثنائية صديقة للبيئة.",
      ur: "جدید ترین کولنگ سسٹمز اور ریاض میٹرو سے براہ راست منسلک یہ اسٹیڈیم شائقین کو عالمی معیار کی سہولیات فراہم کرے گا اور سعودی عرب کے ماحول دوست اسپورٹس ایونٹس کے ویژن کو عملی جامہ پہنائے گا۔"
    }
  },
  {
    id: "fallback-mofa-visa-portal-attestation-sep24-2026",
    category: "residency",
    impact: "High",
    source: "Ministry of Foreign Affairs (MOFA) & KSA Visa Platform (visa.mofa.gov.sa)",
    date: "September 24, 2026",
    url: "https://visa.mofa.gov.sa/",
    createdAt: "2026-09-24T10:00:00.000Z",
    title: {
      en: "MOFA Upgrades Unified KSA Visa Platform with Instant Digital Attestation & Multi-Entry Visit Directives",
      ar: "وزارة الخارجية تطلق تحديثات المنصة الوطنية الموحدة للتأشيرات مع التصديق الرقمي وتمديد الزيارات العائلية",
      ur: "وزارتِ خارجہ (MOFA) نے کے ایس اے ویزا پلیٹ فارم پر فوری ڈیجیٹل تصدیق اور ملٹیپل فیملی وزٹ ویزا کے نئے ضوابط جاری کر دیے"
    },
    summary: {
      en: "The Ministry of Foreign Affairs (MOFA) deployed major operational upgrades across visa.mofa.gov.sa and services.mofa.gov.sa, automating consular document attestations through electronic verification seals. The portal introduced instant validity renewals for multi-entry family and business visit visas, eliminating physical embassy trips for applicants in over 120 partner countries.",
      ar: "دشنت وزارة الخارجية حزمة تحديثات كبرى عبر المنصة الوطنية الموحدة للتأشيرات (visa.mofa.gov.sa) وبوابة الخدمات القنصلية، مع تفعيل الختم الرقمي المعتمد للتصاديق الإلكترونية، وإتاحة التمديد الفوري لتأشيرات الزيارة العائلية والتجارية المتعددة إلكترونياً دون الحاجة لمراجعة الممثليات الدبلوماسية في أكثر من 120 دولة.",
      ur: "سعودی وزارتِ خارجہ (MOFA) نے اپنے مرکزی ویزا پورٹل (visa.mofa.gov.sa) اور قونصلر سروسز میں بڑی ڈیجیٹل تبدیلیاں نافذ کی ہیں، جن کے تحت دستاویزات کی تصدیق الیکٹرانک مہر کے ساتھ خودکار کر دی گئی ہے اور ملٹیپل فیملی و بزنس وزٹ ویزا کی فوری آن لائن تجدید کی سہولت فراہم کر دی گئی ہے۔"
    },
    aiInsight: {
      en: "Automating consular verification removes visa processing bottlenecks for multinational firms and resident expatriates sponsoring families, reinforcing Saudi Arabia's diplomatic agility and cross-border connectivity.",
      ar: "يسهم أتمتة التصاديق القنصلية في تسريع إجراءات استقدام عائلات المقيمين وتسهيل تنقل المستثمرين ورواد الأعمال الدوليين، بما يعزز انفتاح بيئة الأعمال السعودية عالمياً.",
      ur: "قونصلر تصدیق کے خودکار ہونے سے بین الاقوامی کمپنیوں اور مقیم غیر ملکیوں کے لیے فیملی وزٹ اور بزنس ویزا کے مراحل تیز اور آسان ہو گئے ہیں۔"
    }
  },
  {
    id: "fallback-mcit-cst-ai-cloud-sandbox-sep23-2026",
    category: "opportunity",
    impact: "High",
    source: "Ministry of Communications and Information Technology (MCIT) & CST (cst.gov.sa)",
    date: "September 23, 2026",
    url: "https://www.mcit.gov.sa/",
    createdAt: "2026-09-23T12:00:00.000Z",
    title: {
      en: "MCIT and CST Unveil SAR 15B Sovereign AI Compute Framework & Advanced Cloud Regulatory Sandbox",
      ar: "وزارة الاتصالات وهيئة الاتصالات والفضاء والتقنية تطلقان الإطار التشريعي للحوسبة السحابية وحزم ذكاء اصطناعي بـ 15 مليار ريال",
      ur: "وزارتِ مواصلات و انفارمیشن ٹیکنالوجی اور سی ایس ٹی کا 15 ارب ریال کے اے آئی کمپیوٹ فریم ورک اور کلاؤڈ ریگولیٹری سینڈ باکس کا اعلان"
    },
    summary: {
      en: "The Ministry of Communications and Information Technology (MCIT), in collaboration with the Communications, Space & Technology Commission (CST) and SDAIA, enacted new regulatory guidelines for hyperscale sovereign data centers and generative AI workloads. Qualifying domestic and global cloud operators gain expedited spectrum licenses, energy tariff concessions, and access to a fast-track cross-border data transfer framework.",
      ar: "أطلقت وزارة الاتصالات وتقنية المعلومات بالتعاون مع هيئة الاتصالات والفضاء والتقنية (CST) وسدايا تنظيماً جديداً لمراكز البيانات السحابية الضخمة ونماذج الذكاء الاصطناعي التوليدي باستثمارات تتجاوز 15 مليار ريال، متضمناً حوافز في تعرفة الطاقة وتراخيص طيف ترددي سريعة للشركات التقنية العالمية.",
      ur: "سعودی وزارتِ مواصلات و انفارمیشن ٹیکنالوجی (MCIT) اور سی ایس ٹی نے سدايا (SDAIA) کے تعاون سے ہائپر اسکیل ڈیٹا سینٹرز اور جدید ترین آرٹیفیشل انٹیلی جنس ماڈلز کے لیے 15 ارب ریال کے ترقیاتی فریم ورک اور کلاؤڈ سینڈ باکس کا افتتاح کیا ہے۔"
    },
    aiInsight: {
      en: "Direct regulatory backing for GPU clusters and AI infrastructure accelerates enterprise adoption across Riyadh and NEOM, securing Saudi Arabia's position as the leading compute powerhouse of EMEA.",
      ar: "يدعم الإطار التشريعي توطين البنية التحتية لمعالجات الذكاء الاصطناعي ومراكز الحوسبة الفائقة، مما يجعل المملكة المحور الرقمي الأكثر تقدماً في منطقة الشرق الأوسط وشمال أفريقيا.",
      ur: "اے آئی کمپیوٹنگ اور کلاؤڈ ڈیٹا سینٹرز کی براہ راست سرکاری سرپرستی سعودی عرب کو خطے میں ڈیجیٹل اور ٹیکنالوجی کی سب سے بڑی طاقت بنانے کی جانب اہم سنگِ میل ہے۔"
    }
  },
  {
    id: "fallback-tourism-hospitality-evisa-sep22-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Tourism (MT) & Saudi Tourism Authority (visitsaudi.com)",
    date: "September 22, 2026",
    url: "https://www.mt.gov.sa/",
    createdAt: "2026-09-22T09:30:00.000Z",
    title: {
      en: "Ministry of Tourism Launches Unified Hospitality Licensing Matrix and Expands Instant e-Visa on Visit Saudi",
      ar: "وزارة السياحة تعتمد اللائحة المحدثة لتراخيص مرافق الضيافة وتوسع نطاق التأشيرة السياحية الفورية عبر منصة روح السعودية",
      ur: "وزارتِ سیاحت نے مہمان نوازی اور ہوٹلنگ کے نئے لائسنسنگ قواعد اور وزٹ سعودی پلیٹ فارم پر فوری ای ویزا کی توسیع کر دی"
    },
    summary: {
      en: "The Ministry of Tourism (MT), integrated with the Tourism Licensing Platform (tlp.sa) and Visit Saudi (visitsaudi.com), issued an updated regulatory code for boutique hotels, desert eco-resorts, and short-term residential holiday rentals. The framework standardizes 100% digital classification compliance within 48 hours and broadens instant transit and multi-entry e-visa eligibility to additional global applicant categories.",
      ar: "اعتمدت وزارة السياحة بالتكامل مع منصة التراخيص السياحية ومنصة روح السعودية اللائحة التنفيذية الجديدة لتصنيف مرافق الضيافة والفنادق التراثية والمنتجعات البيئية، مع تقليص مدة إصدار التراخيص إلى 48 ساعة رقمياً، وتوسيع فئات المؤهلين للتأشيرة السياحية الفورية الإلكترونية متعدّدة الدخول.",
      ur: "سعودی وزارتِ سیاحت (MT) نے ٹورازم لائسنسنگ پورٹل (tlp.sa) اور 'روح السعودية' (visitsaudi.com) کے ذریعے ہوٹلوں اور ریزورٹس کے لیے لائسنس کے نئے قواعد جاری کر دیے ہیں جن کے تحت 48 گھنٹے میں ڈیجیٹل این او سی اور دنیا بھر کے مزید ممالک کے لیے فوری ٹورسٹ ای ویزا کی سہولت شامل ہے۔"
    },
    aiInsight: {
      en: "Streamlined hotel operating permits and broader visa funnels support Saudi Arabia's goal of exceeding 150 million international and domestic tourist visits well ahead of 2030 targets.",
      ar: "تسريع التراخيص وتسهيل التأشيرات السياحية يعزز تدفقات النقد الأجنبي ويرفع الطاقة الاستيعابية لقطاع الضيافة تماشياً مع مستهدفات الوصول إلى 150 مليون زيارة سياحية سنوياً.",
      ur: "ہاسپیٹلٹی سیکٹر کے آسان لائسنسنگ نظام اور وزٹ ویزا کی وسعت سے سعودی عرب کے 15 کروڑ سیاحوں کے ہدف کو وقت سے پہلے حاصل کرنے میں مدد ملے گی۔"
    }
  },
  {
    id: "fallback-balady-ejar-smart-mediation-sep20-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Municipalities and Housing (MOMRAH) & Real Estate General Authority (REGA)",
    date: "September 20, 2026",
    url: "https://www.rega.gov.sa/",
    createdAt: "2026-09-20T11:00:00.000Z",
    title: {
      en: "REGA & Ejar Launch Automated Rental Dispute Mediation & Digital Security Deposit Escrow",
      ar: "الهيئة العامة للعقار ومنصة إيجار تطلقان خدمة الصلح العقاري الآلي والمحفظة الرقمية للتأمين",
      ur: "ریئل اسٹیٹ جنرل اتھارٹی اور ایجار نے خودکار تنازعات کے حل اور ڈیجیٹل سیکیورٹی ڈپازٹ اکاؤنٹ کا نفاذ کر دیا"
    },
    summary: {
      en: "The Real Estate General Authority (REGA), integrated with the Ejar platform, deployed mandatory digital security deposit escrow accounts across all new residential and commercial lease agreements. The system automates dispute resolution within 7 calendar days without litigation, enforcing automated refund disbursements and photographic property handover logs on Balady.",
      ar: "أطلقت الهيئة العامة للعقار بالتعاون مع شبكة إيجار خدمة المحفظة الرقمية الموحدة لحفظ مبالغ التأمين الإيجاري لجميع العقود السكنية والتجارية، مع تفعيل مسار الصلح الآلي لفض الخلافات خلال 7 أيام عمل دون حاجة للمحاكم، واعتماد التوثيق المصور للوحدات العقارية.",
      ur: "سعودی ریئل اسٹیٹ جنرل اتھارٹی اور ایجار پورٹل نے تمام نئے رہائشی و تجارتی کرایہ ناموں کے لیے ڈیجیٹل سیکیورٹی ڈپازٹ اکاؤنٹ لازمی قرار دے دیا ہے۔ کسی بھی تنازع کی صورت میں عدالت جائے بغیر 7 دن کے اندر اندر آن لائن ازالہ اور بلدی پورٹل کی تصدیق کے ساتھ ڈپازٹ کی فوری واپسی ممکن ہو گی۔"
    },
    aiInsight: {
      en: "Automating security deposit returns via escrow protects tenant liquidity and eliminates bad-faith landlord withholdings, elevating institutional confidence in Saudi real estate markets under Vision 2030.",
      ar: "يحمي إيداع مبالغ التأمين في حسابات الضمان حقوق المستأجرين ويمنع الاحتجاز غير المبرر للأموال، معززاً الشفافية وجاذبية الاستثمار العقاري بالمملكة.",
      ur: "یہ اقدام کرایہ داروں کے پیسوں کو تحفظ فراہم کرتا ہے اور مکان مالکان کی جانب سے غیر ضروری کٹوتیوں کو روک کر کرایہ داری نظام میں شفافیت لاتا ہے۔"
    }
  },
  {
    id: "fallback-sama-fintech-sme-venture-sep20-2026",
    category: "opportunity",
    impact: "High",
    source: "Saudi Central Bank (SAMA) & Monsha'at",
    date: "September 20, 2026",
    url: "https://www.sama.gov.sa/",
    createdAt: "2026-09-20T08:30:00.000Z",
    title: {
      en: "SAMA and Monsha'at Announce SAR 10B Venture Debt & Fintech Scale-Up Facility for KSA Founders",
      ar: "البنك المركزي ومنشآت يطلقان صندوق تمويل رأس المال الجريء وحلول الفنتك بقيمة 10 مليارات ريال",
      ur: "سعودی سینٹرل بینک اور منشآت نے فنٹیک اور اسٹارٹ اپس کے لیے 10 ارب ریال کے فنڈ کا باضابطہ اعلان کر دیا"
    },
    summary: {
      en: "The Saudi Central Bank (SAMA) partnered with the Small and Medium Enterprises General Authority (Monsha'at) to establish a SAR 10 billion liquidity and venture-debt facility targeting artificial intelligence, open banking, and supply-chain fintech startups. Over 1,200 enterprises with regional headquarters in Riyadh qualify for expedited credit lines and regulatory sandbox fast-tracking.",
      ar: "أعلن البنك المركزي السعودي (ساما) وهيئة 'منشآت' تأسيس برنامج التمويل الجريء وتطوير التقنية المالية بقيمة 10 مليارات ريال لدعم شركات الذكاء الاصطناعي والمصرفية المفتوحة، مع إتاحة مسارات سريعة في البيئة التجريبية التشريعية لأكثر من 1,200 منشأة مقرها الرياض.",
      ur: "سعودی سینٹرل بینک (ساما) اور منشآت نے آرٹیفیشل انٹیلی جنس اور فنٹیک اسٹارٹ اپس کی مدد کے لیے 10 ارب ریال کے وینچر فنڈنگ پروگرام کا آغاز کیا ہے، جس کے تحت ریاض میں موجود رجسٹرڈ کمپنیوں کو فوری قرضے اور آسان قانونی سہولیات دی جائیں گی۔"
    },
    aiInsight: {
      en: "Subsidized liquidity reduces capital acquisition bottlenecks for international expat co-founders and local entrepreneurs, positioning Riyadh as the Middle East's undisputed fintech powerhouse.",
      ar: "تسهم هذه المبادرة في تذليل عقبات التمويل لرواد الأعمال والمستثمرين العالميين والمحليين، مما يرسخ مكانة الرياض كعاصمة إقليمية للابتكار المالي.",
      ur: "یہ فنڈ غیر ملکی اور مقامی کاروباری افراد کو سرمایہ کاری کے بہترین مواقع فراہم کرتا ہے اور ریاض کو خطے کا سب سے بڑا فنانشل ٹیکنالوجی مرکز بناتا ہے۔"
    }
  },
  {
    id: "fallback-hrsd-qiwa-transfer-regulations-sep19-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Human Resources and Social Development (HRSD) & Qiwa Platform",
    date: "September 19, 2026",
    url: "https://hrsd.gov.sa/",
    createdAt: "2026-09-19T14:30:00.000Z",
    title: {
      en: "HRSD & Qiwa Enforce Digital Sponsorship Transfer Directives & Age Slab Work Regulations Across KSA",
      ar: "الموارد البشرية ومنصة قوى تعتمدان الضوابط المحدثة لنقل الكفالة رقمياً ولوائح الفئات العمرية العمالية",
      ur: "وزارتِ انسانی وسائل اور قویٰ پلیٹ فارم کا ڈیجیٹل کفالہ ٹرانسفر اور عمر کے مختلف سلیبس کے لیے نئے ضوابط کا باضابطہ نفاذ"
    },
    summary: {
      en: "The Ministry of Human Resources and Social Development (HRSD), in synchronization with Qiwa, enacted new operational procedures for contractual sponsorship transfers without current employer consent. Key triggers include expired work permits (>30 days), non-payment of wages for 3 consecutive months, or lack of a digitally authenticated contract on Qiwa. The directive also codifies age-slab operational rules and introduces an instant Huroob dispute resolution portal.",
      ar: "أعلنت وزارة الموارد البشرية والتنمية الاجتماعية بالتعاون مع منصة قوى تفعيل المسار الآلي المحدث لنقل الخدمات دون اشتراط موافقة صاحب العمل الحالي، في حالات انتهاء الإقامة لأكثر من 30 يوماً، أو تعثر صرف الأجور لثلاثة أشهر متتالية، أو غياب العقد الموثق. كما حددت اللائحة ضوابط عمل الفئات العمرية وأطلقت بوابة رقمية لفض بلاغات التغيب عن العمل.",
      ur: "وزارتِ انسانی وسائل اور قویٰ پورٹل نے موجودہ کفیل کی رضامندی کے بغیر نوکری اور کفالہ ٹرانسفر کے نئے ڈیجیٹل قواعد نافذ کر دیے ہیں، جن میں اقامہ یا ورک پرمٹ 30 دن سے زائد زائد المیعاد ہونا، مسلسل 3 ماہ تنخواہ نہ ملنا، یا قویٰ پر ڈیجیٹل معاہدہ نہ ہونا شامل ہے۔ مزید برآں، مختلف عمر کے سلیبس کے لیے کام کے الگ قوانین اور ہروب تنازعات کا فوری آن لائن حل بھی متعارف کرایا گیا ہے۔"
    },
    aiInsight: {
      en: "These operational updates eliminate informal transfer friction and provide transparent, legally protected labor mobility under the Labor Reform Initiative (LRI), directly benefiting over 10 million expatriates across the private sector.",
      ar: "تقضي هذه التحديثات التنظيمية على عقبات النقل التقليدية وتوفر مرونة تعاقدية وحماية قانونية بموجب مبادرة تحسين العلاقة التعاقدية، مستفيدة منها شريحة تتجاوز 10 ملايين مقيم في القطاع الخاص.",
      ur: "یہ اصلاحات پرانے پیچیدہ نظام کے بغیر ورکرز کو قانونی تحفظ فراہم کرتی ہیں اور لیبر ریفارم اینیشی ایٹو کے تحت نجی شعبے کے ایک کروڑ سے زائد غیر ملکی ملازمین کو جاب مارکیٹ میں تحفظ دیتی ہیں۔"
    }
  },
  {
    id: "fallback-sama-zatca-einvoicing-phase3-sep19-2026",
    category: "macro",
    impact: "High",
    source: "ZATCA & Saudi Central Bank (SAMA)",
    date: "September 19, 2026",
    url: "https://zatca.gov.sa/",
    createdAt: "2026-09-19T09:15:00.000Z",
    title: {
      en: "ZATCA & SAMA Launch Phase 3 Real-Time E-Invoicing & Automated Tax Clearance Network for KSA Businesses",
      ar: "هيئة الزكاة والضريبة والجمارك والبنك المركزي يطلقان المرحلة الثالثة للربط الآمن للفاتورة الإلكترونية عبر ساما",
      ur: "زکوٰۃ و ٹیکس اتھارٹی (ZATCA) اور ساما کا سعودی کاروباروں کے لیے فیز 3 ای انوائسنگ اور فوری ٹیکس نیٹ ورک کا آغاز"
    },
    summary: {
      en: "Zakat, Tax and Customs Authority (ZATCA), alongside SAMA, inaugurated the integration phase of real-time point-of-sale and B2B corporate billing clearance. Over 85,000 medium and small commercial enterprises have successfully integrated their ERP architectures into the Fatoora cloud portal, unlocking automatic VAT verification and instant supplier reconciliation.",
      ar: "أطلقت هيئة الزكاة والضريبة والجمارك (زاتكا) بالتعاون مع ساما المرحلة التوسعية لمنظومة الفاتورة الإلكترونية (فاتورة) للربط المباشر مع شبكات الدفع ونقاط البيع، مع انضمام أكثر من 85 ألف منشأة تجارية متوسطة وصغيرة للربط السحابي والتحقق الفوري من ضريبة القيمة المضافة.",
      ur: "زکوٰۃ، ٹیکس و کسٹمز اتھارٹی (ZATCA) نے سعودی سینٹرل بینک کے اشتراک سے ای انوائسنگ سسٹم کے فیز 3 کا آغاز کر دیا ہے۔ 85,000 سے زائد چھوٹے اور درمیانے تجارتی ادارے براہ راست فاتورہ کلاؤڈ سے منسلک ہو چکے ہیں جس سے وی اے ٹی کی خودکار تصدیق اور ادائیگیاں فوری ممکن ہو گئی ہیں۔"
    },
    aiInsight: {
      en: "Automated billing integration curbs commercial concealment (Tasattur), reduces accounting disputes, and allows compliant firms to process cross-border supplier transactions in seconds.",
      ar: "يسهم الربط الآلي في مكافحة التستر التجاري، والحد من النزاعات المحاسبية، وتسهيل المدفوعات التجارية العابرة للحدود في ثوانٍ معدودة.",
      ur: "خودکار بلنگ سسٹم کمرشل پردہ پوشی (تستر) کو روکتا ہے اور باضابطہ ٹیکس فائل کرنے والی کمپنیوں کے لیے فوری قانونی ادائیگیاں یقینی بناتا ہے۔"
    }
  },
  {
    id: "fallback-mod-rsaf-national-day-airshow-sep18-2026",
    category: "local",
    impact: "High",
    source: "Ministry of Defence (وزارة الدفاع) & General Entertainment Authority",
    date: "September 18, 2026",
    url: "https://www.mod.gov.sa/",
    createdAt: "2026-09-18T16:00:00.000Z",
    title: {
      en: "Ministry of Defence Announces Historic 96th Saudi National Day Air Shows Across Six Regional Hubs",
      ar: "وزارة الدفاع تعلن جدول أضخم استعراض جوي لليوم الوطني الـ96 في سماء 6 مدن سعودية بمشاركة الصقور الخضر",
      ur: "وزارتِ دفاع کا 96 ویں سعودی قومی دن پر 6 بڑے شہروں میں تاریخی ایئر شوز اور الصقور الخضر کی شاندار پروازوں کا اعلان"
    },
    summary: {
      en: "The Royal Saudi Air Force (RSAF), in partnership with the General Entertainment Authority, unveiled the finalized schedule for the National Day 96 air displays. Advanced strike fighters including the F-15SA, Typhoon, and Tornado will accompany the Saudi Hawks Aerobatic Team across Jeddah Waterfront, Riyadh KAFD, Al-Khobar Corniche, Taif, Abha, and Tabuk.",
      ar: "كشفت القوات الجوية الملكية السعودية بالتعاون مع الهيئة العامة للترفيه عن المسارات النهائية والمواعيد الزمنية للاستعراضات الجوية الكبرى لليوم الوطني الـ96. تحلق مقاتلات F-15SA والتايفون والتورنيدو بجانب فريق الصقور السعودية فوق واجهة جدة، وسماء الرياض، وكورنيش الخبر، والطائف، وأبها، وتبوك.",
      ur: "رائل سعودی ایئر فورس نے جنرل انٹرٹینمنٹ اتھارٹی کے اشتراک سے 96 ویں نیشنل ڈے پر تاریخی فضائی مظاہروں کے حتمی اوقات جاری کر دیے ہیں۔ جدید ایف 15، ٹائیفون اور ٹورنیڈو طیارے سعودی ہاکس کے ہمراہ جدہ کورنیش، ریاض، الخبر، طائف، ابہا اور تبوک کی فضاؤں میں پرواز کریں گے۔"
    },
    aiInsight: {
      en: "Coordinated airspace management by GACA ensures zero commercial flight disruptions while providing public waterfront and vantage points with prime visual access to military aviation demonstrations.",
      ar: "تضمن إدارة الأجواء المنسقة مع هيئة الطيران المدني انسيابية الحركة الجوية التجارية وتوفير أفضل مواقع المشاهدة العامة على الواجهات البحرية.",
      ur: "سول ایوی ایشن کے تعاون سے فضائی ٹریفک کو بغیر کسی رکاوٹ کے جاری رکھتے ہوئے عوام کے لیے ساحلی مقامات اور پارکوں میں بہترین نظارے کا انتظام کیا گیا ہے۔"
    }
  },
  {
    id: "fallback-hrsd-national-day-holiday-calendar-sep18-2026",
    category: "residency",
    impact: "High",
    source: "Ministry of Human Resources and Social Development (HRSD)",
    date: "September 18, 2026",
    url: "https://hrsd.gov.sa/",
    createdAt: "2026-09-18T11:00:00.000Z",
    title: {
      en: "HRSD Declares Official 4-Day Paid Holiday for Saudi National Day 96 for Public & Private Sectors",
      ar: "الموارد البشرية تعلن رسمياً إجازة اليوم الوطني الـ96 مدفوعة الأجر للقطاعين العام والخاص والبنوك والمدارس",
      ur: "وزارتِ انسانی وسائل کی جانب سے 96 ویں سعودی نیشنل ڈے پر سرکاری، نجی و بینکنگ سیکٹر کے لیے 4 روزہ باضابطہ تنخواہ دار تعطیلات کا اعلان"
    },
    summary: {
      en: "HRSD issued official holiday guidelines stipulating a 4-day nationwide break for Saudi National Day 96. Employees in the private and non-profit sectors receive full statutory paid leave pursuant to Article 127 of the Executive Regulations of the Saudi Labor Law, with financial overtime protections for shift workers.",
      ar: "أصدرت وزارة الموارد البشرية التعميم الرسمي لإجازة اليوم الوطني الـ96 المقررة بـ 4 أيام عطلة رسمية مدفوعة الأجر لكافة العاملين في القطاع الخاص، وغير الربحي، والدوائر الحكومية، وفق المادة 127 من اللائحة التنفيذية لنظام العمل، مع احتساب الأجر الإضافي للمناوبات الضرورية.",
      ur: "وزارتِ انسانی وسائل نے 96 ویں قومی دن کے موقع پر 4 روزہ طویل ویک اینڈ چھٹیوں کا باضابطہ نوٹیفکیشن جاری کر دیا ہے۔ سعودی لیبر لاء کے آرٹیکل 127 کے تحت نجی و فلاحی اداروں کے تمام ملازمین کو مکمل تنخواہ کے ساتھ چھٹی ملے گی جبکہ ایمرجنسی ڈیوٹی کرنے والوں کو اوور ٹائم ادا کیا جائے گا۔"
    },
    aiInsight: {
      en: "Mandatory statutory compliance safeguards labor rights across retail and hospitality sectors. Employers requiring active presence must issue compensatory rest days or statutory overtime premiums.",
      ar: "يلزم النظام المنشآت بحفظ حقوق العاملين؛ ويجب على أصحاب الأعمال تعويض العاملين بالمناوبة بيوم بديل أو أجر إضافي وفق المادة 107 من نظام العمل.",
      ur: "یہ حکمنامہ نجی شعبے میں ورکرز کے حقوق کا تحفظ کرتا ہے، جن اداروں میں کام ناگزیر ہو وہاں ملازمین کو متبادل چھٹی یا لیبر لاء کے تحت اوور ٹائم دینا لازمی ہے۔"
    }
  },
  {
    id: "fallback-red-sea-amaala-renewable-energy-sep17-2026",
    category: "opportunity",
    impact: "Medium",
    source: "Red Sea Global (RSG)",
    date: "September 17, 2026",
    url: "https://www.redseaglobal.com/",
    createdAt: "2026-09-17T15:30:00.000Z",
    title: {
      en: "Red Sea Global Surpasses 90% Renewable Energy Target at AMAALA Triple Bay Destination",
      ar: "البحر الأحمر الدولية تعلن تجاوز 90% من جاهزية الطاقة المتجددة بمشروع أمالا تريبل باي الساحلي",
      ur: "ریڈ سی گلوبل کا امالا ٹرپل بے لگژری ویلنیس ریزورٹ میں 90 فیصد قابل تجدید توانائی کے سنگ میل کی تکمیل کا اعلان"
    },
    summary: {
      en: "Red Sea Global (RSG) announced that AMAALA's Triple Bay ultra-luxury wellness destination has powered on its utility-scale solar PV and battery storage systems, achieving over 90% off-grid clean energy stability ahead of its late 2026 guest opening.",
      ar: "أعلنت شركة البحر الأحمر الدولية إتمام تشغيل منظومة الطاقة الشمسية المستقلة ومحطات تخزين البطاريات العملاقة في وجهة 'تريبل باي' بمشروع أمالا، محققة استقلالية تامة بالطاقة المتجددة بنسبة تفوق 90% قبل استقبال الزوار أواخر عام 2026.",
      ur: "ریڈ سی گلوبل نے امالا کے فائیو اسٹار ٹرپل بے منصوبے میں بڑے سولر پلانٹ اور انرجی اسٹوریج سسٹمز کو کامیابی سے فعال کر دیا ہے، جس سے 2026 کے اواخر میں سیاحوں کے استقبال سے قبل 90 فیصد ماحول دوست بجلی کی فراہمی یقینی ہو گئی ہے۔"
    },
    aiInsight: {
      en: "AMAALA and the Red Sea destination solidify Saudi Arabia's leadership in regenerative ecotourism and zero-carbon infrastructure, serving as a regional model for sustainable mega-developments.",
      ar: "يرسخ مشروعا أمالا والبحر الأحمر ريادة المملكة في السياحة البيئية المتجددة والبنية التحتية الخالية من الانبعاثات، كنموذج إقليمي رائد للمشاريع العملاقة المستدامة.",
      ur: "امالا اور بحیرہ احمر کا منصوبہ ماحول دوست سیاحت اور زیرو کاربن انفراسٹرکچر میں سعودی عرب کی عالمی قیادت کا منہ بولتا ثبوت ہے۔"
    }
  },
  {
    id: "fallback-momrah-municipal-facade-signage-sep17-2026",
    category: "community",
    impact: "Medium",
    source: "Ministry of Municipal and Rural Affairs and Housing (MOMRAH)",
    date: "September 17, 2026",
    url: "https://momrah.gov.sa/",
    createdAt: "2026-09-17T08:45:00.000Z",
    title: {
      en: "MOMRAH Enforces Unified Commercial Façade & Urban Landscape Guidelines Across Major Saudi Cities",
      ar: "وزارة البلديات والإسكان تبدأ تطبيق اشتراطات المشهد الحضري واللوحات التجارية الموحدة في المدن الكبرى",
      ur: "سعودی وزارت بلدیات و ہاؤسنگ کی جانب سے بڑے شہروں میں دکانوں کے سائن بورڈز اور خوبصورتی کے نئے بلدیاتی ضوابط کا نفاذ"
    },
    summary: {
      en: "MOMRAH launched strict enforcement of the Urban Landscape Enhancement Code. Commercial establishments across Riyadh, Jeddah, and Dammam must comply with standardized exterior signage dimensions, Arabic typographical predominance, and illuminated LED requirements via the Balady portal.",
      ar: "بدأت وزارة البلديات والإسكان الجولات الرقابية المكثفة لتطبيق دليل تحسين المشهد الحضري، ملزمة كافة المتاجر والمنشآت التجارية في الرياض وجدة والدمام بتوحيد مقاسات اللوحات الإعلانية، ووضوح الخط العربي بنسبة 70% على الأقل، واستيفاء تصاريح منصة بلدي.",
      ur: "سعودی وزارت بلدیات و ہاؤسنگ نے شہری خوبصورتی کے تحفظ کے لیے ریاض، جدہ اور دمام میں تجارتی دکانوں کے سائن بورڈز اور فرنٹ والز کے نئے معیار پر سختی سے عمل درآمد شروع کر دیا ہے، جس کے تحت بلدی پورٹل سے باضابطہ تصدیق اور عربی زبان کو نمایاں رکھنا لازمی ہے۔"
    },
    aiInsight: {
      en: "Standardized façades elevate visual appeal in metropolitan commercial districts. Retailers that promptly calibrate signage avoid municipal fines and benefit from enhanced customer footfall.",
      ar: "يعزز توحيد واجهات المحلات الجاذبية البصرية في المناطق التجارية، ويجنب أصحاب المتاجر الغرامات البلدية مع تحسين تجربة التسوق.",
      ur: "دکانوں کے معیاری سائن بورڈز مارکیٹوں کی خوبصورتی میں اضافہ کرتے ہیں اور فوری ضوابط مکمل کرنے والے دکاندار بھاری جرمانوں سے محفوظ رہتے ہیں۔"
    }
  },
  {
    id: "fallback-saff-khaleeji-27-squad-2026",
    category: "sports",
    impact: "High",
    source: "Saudi Arabian Football Federation (الاتحاد السعودي لكرة القدم)",
    date: "September 16, 2026",
    url: "https://www.saff.com.sa/",
    createdAt: "2026-09-16T17:00:00.000Z",
    title: {
      en: "Saudi Football Federation Confirms 26-Man Squad for Arabian Gulf Cup 27 in Jeddah",
      ar: "الاتحاد السعودي لكرة القدم يعلن القائمة النهائية للمنتخب الوطني المشاركة في خليجي 27 بجدة",
      ur: "سعودی فٹبال فیڈریشن کا عرب گلف کپ 27 کے لیے 26 رکنی قومی اسکواڈ کا باضابطہ اعلان"
    },
    summary: {
      en: "The Saudi Arabian Football Federation (SAFF) officially unveiled the 26-player roster for the 27th Arabian Gulf Cup hosted in Jeddah (Sep 23 - Oct 4, 2026). The Green Falcons boast a 25.4-year average squad age, led by an 8-player Al-Hilal contingent, 6 from Al-Nassr, and 3 breakthrough U-23 prodigies.",
      ar: "أعلن الاتحاد السعودي لكرة القدم القائمة الرسمية لكتيبة الصقور الخضر (26 لاعباً) لخوض منافسات كأس الخليج العربي الـ27 في جدة. تصدر نادي الهلال التمثيل بـ8 لاعبين يليه النصر بـ6 لاعبين، مع تصعيد 3 مواهب أولمبية بمعدل أعمار عام يبلغ 25.4 عاماً.",
      ur: "سعودی عربین فٹبال فیڈریشن نے جدہ میں منعقد ہونے والے 27 ویں خلیجی کپ کے لیے 26 رکنی حتمی اسکواڈ کا اعلان کر دیا ہے۔ اسکواڈ میں الہلال کے 8 اور النصر کے 6 کھلاڑی شامل ہیں جبکہ 3 نوجوان اولمپک کھلاڑیوں کو بھی موقع دیا گیا ہے۔"
    },
    aiInsight: {
      en: "This roster strategy balances tournament resilience with generational succession, using home advantage at King Abdullah Sports City (Al-Jawhara) to optimize high-press tactical transitions ahead of 2026 World Cup qualifiers.",
      ar: "تعكس التشكيلة تحولاً تكتيكياً ذكياً يجمع بين صلابة الخبرة في دوري روشن وحيوية المواهب الصاعدة، للاستفادة القصوى من مؤازرة جماهير ملعب الجوهرة المشعة بجدة.",
      ur: "یہ متوازن اسکواڈ ہوم گراؤنڈ پر ملکی وقار کی بحالی کے لیے انتہائی موزوں ہے جہاں الجوہرہ اسٹیڈیم کا پرجوش کراؤڈ سعودی ٹیم کے لیے بارہواں کھلاڑی ثابت ہوگا۔"
    }
  },
  {
    id: "fallback-cairo-summit-mbs-sisi-2026",
    category: "macro",
    impact: "High",
    source: "Saudi Press Agency (واس) & Cairo Presidency",
    date: "September 15, 2026",
    url: "https://www.spa.gov.sa/",
    createdAt: "2026-09-15T18:00:00.000Z",
    title: {
      en: "Crown Prince Mohammed bin Salman and President El-Sisi Conclude High-Level Strategic Talks in Cairo",
      ar: "ولي العهد والرئيس المصري يختتمان مباحثات قمة القاهرة الاستراتيجية: شراكة استثمارية وصون أمن البحر الأحمر",
      ur: "قاہرہ میں سعودی ولی عہد اور صدر السیسی کے درمیان تاریخی مذاکرات: بحیرہ احمر کی حفاظت اور اربوں ڈالر کے معاشی معاہدے"
    },
    summary: {
      en: "HRH Crown Prince Mohammed bin Salman met with Egyptian President Abdel Fattah El-Sisi at Al-Ittihadiya Palace. The summit formalized the Bilateral Investment Promotion & Protection Agreement (IPA), reviewed progress on the 3,000 MW electrical grid interconnection, and affirmed unyielding joint security measures for maritime navigation through the Red Sea and Bab al-Mandab.",
      ar: "عقد صاحب السمو الملكي الأمير محمد بن سلمان جلسة مباحثات معمقة مع الرئيس عبدالفتاح السيسي بقصر الاتحادية، توجت بتوقيع اتفاقية تشجيع وحماية الاستثمارات المتبادلة، ومتابعة المراحل التشغيلية لمشروع الربط الكهربائي (3000 ميجاوات)، مع تأكيد مشترك على صون حرية الملاحة والتصدي الصارم لتهديدات البحر الأحمر وباب المندب.",
      ur: "سعودی ولی عہد شہزادہ محمد بن سلمان اور مصری صدر السیسی کی قصر الاتحادیہ میں تفصیلی ملاقات۔ دونوں ممالک کے درمیان سرمایہ کاری کے تحفظ کا دوطرفہ تاریخی معاہدہ طے پایا، 3,000 میگاواٹ کے پاور گرڈ منصوبے کا جائزہ لیا گیا، اور بحیرہ احمر میں عالمی تجارت کی مکمل حفاظت کے عزم کا اعادہ کیا گیا۔"
    },
    aiInsight: {
      en: "This diplomatic convergence solidifies the Arab world's core military and financial axis. The investment protection pact directly de-risks over 7,000 Saudi operating entities in Egypt, while naval cooperation safeguards Suez Canal and King Abdullah Port logistics corridors.",
      ar: "يرسخ هذا اللقاء التاريخي محور التوازن العربي؛ إذ تمنح اتفاقية حماية الاستثمارات ضمانة قانونية لأكثر من 7,000 شركة سعودية بمصر، في حين يؤمن التعاون البحري تدفقات التجارة العالمية عبر قناة السويس وميناء الملك عبدالله.",
      ur: "یہ سربراہی اجلاس مشرقِ وسطیٰ میں استحکام کا ضامن ہے۔ سرمایہ کاری تحفظ معاہدے سے مصر میں کام کرنے والی 7,000 سے زائد سعودی کمپنیوں کے مفادات محفوظ ہو گئے ہیں جبکہ نہر سویز اور سعودی بندرگاہوں کو مشترکہ بحری تحفظ مل گیا ہے۔"
    }
  },
  {
    id: "fallback-moe-grading-matrix-1448",
    category: "education",
    impact: "High",
    source: "Saudi Ministry of Education (وزارة التعليم)",
    date: "September 14, 2026",
    url: "https://www.moe.gov.sa/",
    createdAt: "2026-09-14T12:00:00.000Z",
    title: {
      en: "Ministry of Education Approves Continuous Assessment Framework: 60% Coursework & 40% Final Exam Split",
      ar: "وزارة التعليم تعتمد لائحة تقويم الطالب وتوزيع درجات أعمال السنة: 60 درجة لأعمال السنة و40 للاختبار النهائي",
      ur: "سعودی وزارتِ تعلیم کا سالانہ امتحانی درجات کے نئے فارمولے کا نفاذ: 60 فیصد سالانہ کارکردگی اور 40 فیصد فائنل امتحان"
    },
    summary: {
      en: "The Saudi Ministry of Education has released the standardized assessment directives for the 1448H academic year across all public and private schools. The updated matrix mandates that continuous coursework accounts for 60% (comprising 20% short quizzes, 15% performance tasks, 15% homework & digital portfolios, and 10% attendance/engagement), while end-of-term examinations represent the remaining 40%.",
      ar: "أصدرت وزارة التعليم التنظيمات الرسمية المعتمدة لتوزيع درجات أعمال السنة وتقويم الطلاب للعام الدراسي 1448هـ. خُصصت 60 درجة لأعمال السنة (20 درجة للاختبارات القصيرة، 15 درجة للمهمات الأدائية، 15 درجة للواجبات والأنشطة عبر منصة مدرستي، و10 درجات للمواظبة والحضور الصفي)، فيما خُصصت 40 درجة للاختبار التحريري والعملي النهائي.",
      ur: "سعودی وزارتِ تعلیم نے تعلیمی سال 1448ھ کے پہلے سمسٹر کے لیے طلبہ کی مارکنگ اسکیم کا حتمی اعلان کر دیا۔ 60 فیصد نمبرز سالانہ کارکردگی (20 نمبرز کوئزز، 15 نمبرز عملی پراجیکٹس، 15 نمبرز ہوم ورکس اور مدرستی اسائنمنٹس، 10 نمبرز حاضری) جبکہ 40 فیصد نمبرز فائنل تحریری امتحان کے لیے مختص کیے گئے ہیں۔"
    },
    aiInsight: {
      en: "This shift reinforces continuous experiential learning and digital accountability via the Madrasati and Noor portals. Expat families and parents must closely monitor attendance and weekly tasks, as cumulative GPA directly influences the prestigious Unified University Admission Mawzoonah ratios.",
      ar: "يرسخ هذا التنظيم نهج التعلم المستمر والتحول الرقمي عبر منصتي مدرستي ونظام نور. يتوجب على أولياء الأمور متابعة الحضور والمهام الأدائية أسبوعياً؛ إذ يُعد المعدل التراكمي المرتكز الأساسي لاحتساب النسبة الموزونة للقبول الجامعي الموحد.",
      ur: "یہ نیا نظام منصہ مدرستی اور نظام نور کے ذریعے طلبہ کی روزانہ کارکردگی کو شفاف بناتا ہے۔ والدین کو حاضری اور ہفتہ وار اسائنمنٹس پر خصوصی توجہ دینی چاہیے کیونکہ اسکول کا مجموعی اسکور ہی سعودی یونیورسٹیوں کے داخلے کی موزونہ فیصد کا تعین کرتا ہے۔"
    }
  },
  {
    id: "fallback-misa-august-2026",
    category: "regulatory",
    impact: "High",
    source: "Ministry of Investment (MISA)",
    date: "August 7, 2026",
    url: "https://www.misa.gov.sa/",
    createdAt: "2026-08-07T10:00:00.000Z",
    title: {
      en: "MISA & Ministry of Commerce Enforce Instant Electronic Commercial Registration for Global Investors",
      ar: "وزارة الاستثمار ووزارة التجارة تطبقان نظام السجل التجاري الإلكتروني الفوري للمستثمرين العالميين",
      ur: "وزارت سرمایہ کاری اور وزارت تجارت کا عالمی سرمایہ کاروں کے لیے فوری الیکٹرانک کمرشل رجسٹریشن کا نفاذ"
    },
    summary: {
      en: "The Ministry of Investment (MISA), alongside the Ministry of Commerce, has fully operationalized an automated electronic registration framework under Saudi Arabia's updated Investment Law. International tech enterprises and foreign investors now receive commercial registration (CR) approvals within 15 minutes, guaranteed 100% foreign equity security, and streamlined tax incentive processing within Special Economic Zones (SEZs).",
      ar: "أعلنت وزارة الاستثمار بالتعاون مع وزارة التجارة عن التفعيل الكامل لنظام السجل التجاري الإلكتروني الآلي بموجب نظام الاستثمار المحدث. تحصل الشركات العالمية والمستثمرون الأجانب الآن على موافقات السجل التجاري خلال 15 دقيقة مع ضمان الملكية الكاملة بنسبة 100% وتسهيل المزايا الضريبية في المناطق الاقتصادية الخاصة.",
      ur: "وزارت سرمایہ کاری نے وزارت تجارت کے ساتھ مل کر سعودی عرب کے نئے انویسٹمنٹ لاء کے تحت خودکار الیکٹرانک رجسٹریشن فریم ورک کو مکمل طور پر فعال کر دیا ہے۔ عالمی کمپنیوں اور غیر ملکی سرمایہ کاروں کو 15 منٹ کے اندر فوری commercial registration (CR)، 100 فیصد ملکیت کی ضمانت، اور خصوصی اقتصادی زونز کے اندر ٹیکس فوائد فراہم کیے جا رہے ہیں۔"
    },
    aiInsight: {
      en: "Replacing legacy licensing requirements with instant registration eliminates foreign expansion friction. Global enterprises establishing GCC operations in Riyadh can immediately secure commercial credentials and streamline executive residency pathways.",
      ar: "إن استبدال متطلبات الترخيص السابقة بالتسجيل الفوري يزيل عقبات التوسع الأجنبي. يمكن للشركات العالمية التي تؤسس أعمالها في الرياض التقديم فوراً وتسهيل مسارات الإقامة للتنفيذيين.",
      ur: "پرانے لائسنسنگ نظام کو فوری رجسٹریشن سے بدلنے سے غیر ملکی توسیع میں انتظامی تاخیر ختم ہو جاتی ہے۔ عالمی اداروں کو ریاض میں فوری تجارتی اسناد اور ایگزیکٹوز کی رہائشی کارروائیوں کو ہموار کرنے کے لیے اس سہولت سے فائدہ اٹھانا چاہیے۔"
    }
  },
  {
    id: "fallback-sama-august-2026",
    category: "macro",
    impact: "High",
    source: "Saudi Central Bank (SAMA)",
    date: "August 6, 2026",
    url: "https://www.sama.gov.sa/",
    createdAt: "2026-08-06T14:30:00.000Z",
    title: {
      en: "SAMA Enforces Payment System Oversight Framework & Phase 3 Open Banking Mandates",
      ar: "ساما تطبق إطار الإشراف على نظم المدفوعات وأنظمة المرحلة الثالثة للمصرفية المفتوحة",
      ur: "ساما نے پیمنٹ سسٹمز کے اوور سائٹ فریم ورک اور فیز 3 اوپن بینکنگ قوانین کا باضابطہ نفاذ کر دیا"
    },
    summary: {
      en: "The Saudi Central Bank (SAMA) has officially enforced its updated Oversight Framework for Payment Systems and Phase 3 Open Banking regulations. The mandate requires commercial banks and licensed fintechs to provide standardized API rails for B2B liquidity management, real-time cross-border GCC interbank settlements, and automated corporate compliance via the Wathq verification network.",
      ar: "أصدر البنك المركزي السعودي (ساما) رسمياً إطار الإشراف المحدث لنظم المدفوعات والأنظمة التنفيذية للمرحلة الثالثة للمصرفية المفتوحة. يلزم القرار البنوك التجارية وشركات التقنية المالية بتقديم واجهات برمجة تطبيقات معيارية لإدارة السيولة التجارية والتسويات الفورية عبر الحدود بين دول الخليج والتحقق الآلي من الامتثال.",
      ur: "سعودی سینٹرل بینک (SAMA) نے پیمنٹ سسٹمز کے لیے اپ ڈیٹ شدہ اوور سائٹ فریم ورک اور اوپن بینکنگ کے فیز 3 قوانین کو نافذ کر دیا ہے۔ ہدایت کے تحت لائسنس یافتہ بینکوں اور فن ٹیک کمپنیوں کے لیے B2B لیکویڈیٹی مینجمنٹ، جی سی سی بین البنکی ادائیگیوں اور واثق نیٹ ورک کے ذریعے خودکار تعمیل کے لیے APIs فراہم کرنا لازمی ہے۔"
    },
    aiInsight: {
      en: "SAMA's modernized payment rules accelerate Vision 2030's 70% non-cash transaction target. Corporate treasury departments gain transparent multi-bank cash visibility and significantly reduced transaction fees across the Middle East.",
      ar: "تسرع القواعد المصرفية المحدثة لساما تحقيق هدف 70% للمعاملات غير النقدية ضمن رؤية 2030. تكتسب إدارات الخزينة بالشركات رؤية شفافة للسيولة وانخفاضاً كبيراً في رسوم المعاملات عبر المنطقة.",
      ur: "SAMA کی جدید ریگولیٹری اصلاحات رؤیت 2030 کے تحت 70 فیصد کیش لیس لین دین کے ہدف کو تیز کرتی ہیں۔ کارپوریٹ مالیاتی شعبوں کو حقیقی وقت میں متعدد بینکوں کی لیکویڈیٹی مانیٹرنگ اور کم اخراجات کا براہ راست فائدہ ملتا ہے۔"
    }
  },
  {
    id: "fallback-cma-august-2026",
    category: "residency",
    impact: "High",
    source: "Capital Market Authority (CMA)",
    date: "August 5, 2026",
    url: "https://cma.org.sa/",
    createdAt: "2026-08-05T08:15:00.000Z",
    title: {
      en: "CMA & Jawazat Launch Fast-Track Foreign Capital Entry & Investor Golden Residency Portal",
      ar: "هيئة السوق المالية والجوازات تطلقان منصة الإثمار الأجنبي المباشر والإقامة الذهبية للمستثمرين",
      ur: "کیپٹل مارکیٹ اتھارٹی اور جوازات کا براہ راست غیر ملکی سرمایہ کاری اور گولڈن ویزا کے لیے تیز رفتار پورٹل"
    },
    summary: {
      en: "The Capital Market Authority (CMA) in coordination with Jawazat has expanded direct foreign investment access on the Tadawul stock exchange, removing legacy swap restrictions. Simultaneously, a unified portal grants fast-tracked 5-year renewable or permanent Premium Residency clearances for institutional asset managers, C-suite executives, and tech venture founders.",
      ar: "أعلنت هيئة السوق المالية بالتعاون مع الجوازات عن توسيع نطاق الاستثمار الأجنبي المباشر في سوق الأسهم (تداول) وإلغاء القيود السابقة. في الوقت نفسه، تمنح منصة موحدة موافقات سريعة للإقامة المميزة (الذهبية) لمديري الأصول التنفيذيين ومؤسسي المشاريع التقنية.",
      ur: "کیپٹل مارکیٹ اتھارٹی (CMA) نے جوازات کے ساتھ مل کر تداول اسٹاک ایکسچینج میں براہ راست غیر ملکی سرمایہ کاری کی سہولت میں اضافہ کیا ہے۔ اسی کے ساتھ ایک مربوط پورٹل ادارہ جاتی سرمایہ کاروں اور ٹیک بانیوں کے لیے پریمیم رہائش (گولڈن ویزا) کی تیز رفتار منظوری فراہم کرتا ہے۔"
    },
    aiInsight: {
      en: "Coupling capital market liberalization directly with long-term executive residency strengthens Saudi Arabia's standing in global emerging market indices. International fund managers can now achieve direct equity market exposure and residential stability in one streamlined workflow.",
      ar: "إن ربط تحرير السوق المالية بالإقامة طويلة الأجل يعزز موقع المملكة في مؤشرات الأسواق الناشئة العالمية. يمكن لمديري الصناديق العالمية الآن تحقيق الاستثمار المباشر والاستقرار السكني عبر إجراءات موحدة.",
      ur: "کیپٹل مارکیٹ کو آزاد بنانے اور طویل مدتی رہائش فراہم کرنے سے عالمگیر انڈیکس میں سعودی عرب کا مقام مضبوط ہوتا ہے۔ بین الاقوامی فنڈ مینیجرز اب مارکیٹ ایکسپوژر اور رہائشی تحفظ ایک ہی جگہ سے حاصل کر سکتے ہیں۔"
    }
  }
];
