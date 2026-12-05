import { BlogPost } from '../types';

export const ZATCA_WAIVER_FAQS = {
  en: [
    {
      q: 'When does ZATCA’s Cancellation of Fines and Exemption of Financial Penalties Initiative permanently expire?',
      a: 'The current six-month extension authorized by the Minister of Finance runs from July 1, 2026, and expires permanently at midnight on December 31, 2026. All overdue returns must be filed and 100% of principal tax settled (or an official installment plan requested) on or before December 31, 2026.'
    },
    {
      q: 'Which Saudi taxes and ZATCA domains are covered under the December 31, 2026 penalty waiver?',
      a: 'The exemption covers financial penalties across five core Saudi tax laws administered by ZATCA: Value Added Tax (VAT), Corporate Income Tax (CIT), Withholding Tax (WHT), Excise Tax, and Real Estate Transaction Tax (RETT). Zakat (2.5%) operates under a separate Zakat regulatory framework, and Customs duties fall under the GCC Unified Customs Law.'
    },
    {
      q: 'Why is the June 30, 2026 return due-date cutoff so critical?',
      a: 'ZATCA strictly restricts the December 31, 2026 waiver to tax returns, declarations, and payment obligations whose statutory due date fell on or before June 30, 2026. Any filing or payment due on or after July 1, 2026 (such as Q3 or Q4 2026 VAT returns) is excluded and accrues standard statutory fines.'
    },
    {
      q: 'Does the ZATCA penalty waiver cover e-invoicing (Fatoora) or Article 45 field inspection fines?',
      a: 'No. Penalties imposed under Article (45) of the Saudi VAT Law—including field inspection violations and Fatoora e-invoicing non-compliance fines starting at SAR 1,000 to SAR 50,000+—are explicitly excluded from the cancellation initiative alongside proven tax evasion assessments.'
    },
    {
      q: 'Can businesses use an installment plan if they cannot pay the full principal tax before December 31, 2026?',
      a: 'Yes. Taxpayers may apply for an official installment payment plan through the ZATCA portal while the initiative remains active on or before December 31, 2026. However, every scheduled installment must be paid on time—defaulting on installments cancels the exemption and reinstates all suspended fines.'
    },
    {
      q: 'Are previously paid fines or principal tax debts waived under the initiative?',
      a: 'No. The initiative waives eligible unpaid administrative fines only. Taxpayers must still settle 100% of the underlying principal tax liability, and financial penalties already paid via SADAD prior to the initiative cannot be refunded or credited toward future tax periods.'
    },
    {
      q: 'What happens on February 1, 2027 after the penalty waiver ends?',
      a: 'Just 32 days after the December 31, 2026 cutoff, Wave 25 of ZATCA’s Fatoora Phase 2 E-Invoicing Integration Mandate takes effect on February 1, 2027 for businesses whose annual taxable revenue exceeded SAR 187,500—bringing renewed audit focus on unintegrated POS and ERP systems.'
    }
  ],
  ar: [
    {
      q: 'متى تنتهي مبادرة إلغاء الغرامات والإعفاء من العقوبات المالية لدى زاتكا نهائياً؟',
      a: 'ينتهي التمديد الحالي الممتد لستة أشهر من 1 يوليو 2026م بشكل نهائي في نهاية يوم 31 ديسمبر 2026م. يجب استكمال التسجيل ورفع جميع الإقرارات المتأخرة وسداد 100% من أصل الضريبة أو تقديم طلب خطة تقسيط معتمدة قبل منتصف ليل 31 ديسمبر 2026م.'
    },
    {
      q: 'ما هي الضرائب والقطاعات المشمولة بالمبادرة تحت اختصاص هيئة الزكاة والضريبة والجمارك؟',
      a: 'تشمل المبادرة غرامات خمسة أنظمة ضريبية رئيسية تديرها زاتكا: ضريبة القيمة المضافة، ضريبة الدخل للشركات، ضريبة الاستقطاع، ضريبة السلع الانتقائية، وضريبة التصرفات العقارية. أما الزكاة (2.5%) فتخضع للائحتها المستقلة، وتخضع الرسوم الجمركية لنظام الجمارك الموحد.'
    },
    {
      q: 'لماذا يُعد تاريخ 30 يونيو 2026م حاسماً للاستفادة من الإعفاء؟',
      a: 'تقصر زاتكا نطاق الإعفاء على الإقرارات والالتزامات التي حل موعد استحقاقها النظامي في أو قبل 30 يونيو 2026م فقط. أي إقرارات أو مستحقات يبدأ تاريخ استحقاقها من 1 يوليو 2026م فأكثر، مثل إقرارات الربعين الثالث والرابع، مستبعدة تماماً وتطبق عليها الغرامات الاعتيادية.'
    },
    {
      q: 'هل تشمل المبادرة غرامات الفوترة الإلكترونية (فاتورة) أو مخالفات المادة 45؟',
      a: 'لا. تستثني ضوابط مبادرة زاتكا صراحةً الغرامات المنصوص عليها في المادة (45) من نظام ضريبة القيمة المضافة ومخالفات الرقابة الميدانية والفوترة الإلكترونية التي تبدأ من 1,000 إلى 50,000 ريال فأكثر، إضافة إلى غرامات التهرب الضريبي المثبتة.'
    },
    {
      q: 'هل يمكن تقسيط أصل الضريبة إذا تعذر السداد الكامل قبل 31 ديسمبر 2026؟',
      a: 'نعم، تتيح زاتكا للمكلف التقدم بطلب خطة تقسيط لأصل الضريبة عبر البوابة الإلكترونية خلال سريان المبادرة حتى 31 ديسمبر 2026م، شريطة الالتزام التام بسداد جميع الأقساط في مواعيدها؛ حيث يؤدي التعثر إلى إلغاء الإعفاء وإعادة فرض الغرامات.'
    },
    {
      q: 'هل يُعفى المكلف من أصل الضريبة أو تُسترد الغرامات المسددة سابقاً؟',
      a: 'لا، تقتصر المبادرة على الإعفاء من الغرامات الإدارية غير المسددة فقط، ولا تشمل أصل الضريبة الواجب سداده بنسبة 100%، كما لا تُرد ولا تُقاص أي غرامات سُددت فعلياً عبر نظام سداد قبل انطلاق المبادرة.'
    },
    {
      q: 'ما هو الاستحقاق القادم في 1 فبراير 2027م بعد انتهاء مهلة الإعفاء؟',
      a: 'بعد 32 يوماً فقط من إغلاق المبادرة، تدخل الموجة الخامسة والعشرون (Wave 25) من المرحلة الثانية للفوترة الإلكترونية (الربط والتكامل) حيز التنفيذ في 1 فبراير 2027م للمنشآت التي تتجاوز إيراداتها الخاضعة للضريبة 187,500 ريال سنوياً.'
    }
  ],
  ur: [
    {
      q: 'زاتکا کی جرمانہ معافی کی اسکیم حتمی طور پر کب ختم ہو رہی ہے؟',
      a: 'وزیرِ خزانہ کی منظور کردہ 6 ماہ کی توسیع یکم جولائی 2026 سے شروع ہو کر 31 دسمبر 2026 کی رات 12 بجے مستقل طور پر ختم ہو رہی ہے۔ تمام بقایا ریٹرنز جمع کرانا اور 100% اصل ٹیکس ادا کرنا یا قسط پلان کی درخواست دینا 31 دسمبر 2026 تک لازمی ہے۔'
    },
    {
      q: '31 دسمبر 2026 کی معافی زاتکا کے کن ٹیکس قوانین اور شعبوں پر لاگو ہوتی ہے؟',
      a: 'یہ اسکیم پانچ بڑے سعودی ٹیکس قوانین کے جرمانوں کا احاطہ کرتی ہے: ویلیو ایڈڈ ٹیکس (VAT)، کارپوریٹ انکم ٹیکس (CIT)، ودہولڈنگ ٹیکس (WHT)، ایکسائز ٹیکس، اور رئیل اسٹیٹ ٹرانزیکشن ٹیکس (RETT)۔ زکوٰۃ کا نظام الگ ہے اور کسٹمز ڈیوٹی یونیفائیڈ کسٹمز قانون کے تحت آتی ہے۔'
    },
    {
      q: '30 جون 2026 کی تاریخ کیوں اتنی اہم ہے؟',
      a: 'زاتکا کے قواعد کے مطابق معافی صرف ان ٹیکس ریٹرنز اور ذمہ داریوں پر ملتی ہے جن کی مقررہ آخری تاریخ 30 جون 2026 یا اس سے پہلے تھی۔ یکم جولائی 2026 یا اس کے بعد واجب الادا ریٹرنز، جیسے Q3 یا Q4 2026، اس اسکیم سے مستثنیٰ ہیں۔'
    },
    {
      q: 'کیا ای-انوائسنگ (فاتورہ) یا VAT آرٹیکل 45 کے فیلڈ جرمانے معاف ہوتے ہیں؟',
      a: 'نہیں۔ VAT قانون کے آرٹیکل 45 کے تحت عائد فیلڈ انسپیکشن اور فاتورہ ای-انوائسنگ جرمانے، جو 1,000 سے 50,000 ریال یا اس سے زیادہ ہو سکتے ہیں، ٹیکس چوری کے جرمانوں سمیت اس معافی سے واضح طور پر مستثنیٰ ہیں۔'
    },
    {
      q: 'اگر کمپنی 31 دسمبر 2026 سے پہلے پورا اصل ٹیکس ادا نہ کر سکے تو کیا قسطیں بنوائی جا سکتی ہیں؟',
      a: 'جی ہاں۔ آپ 31 دسمبر 2026 سے پہلے زاتکا پورٹل پر منظور شدہ قسط پلان (Installment Plan) کے لیے درخواست دے سکتے ہیں، لیکن منظور شدہ ہر قسط وقت پر ادا کرنا لازمی ہوگا ورنہ جرمانہ معافی منسوخ ہو جائے گی۔'
    },
    {
      q: 'کیا اصل ٹیکس معاف ہوتا ہے یا پہلے سے ادا شدہ جرمانے واپس ملتے ہیں؟',
      a: 'نہیں۔ اصل ٹیکس رقم 100% ادا کرنا لازم ہے؛ معافی صرف اہل غیر ادا شدہ انتظامی جرمانوں پر ملتی ہے، اور سداد کے ذریعے پہلے سے ادا شدہ جرمانے ریفنڈ یا مستقبل کے ٹیکس میں ایڈجسٹ نہیں ہوتے۔'
    },
    {
      q: '31 دسمبر 2026 کے بعد یکم فروری 2027 کو اگلی بڑی زاتکا ڈیڈلائن کون سی ہے؟',
      a: '31 دسمبر کی ڈیڈلائن کے صرف 32 دن بعد یکم فروری 2027 کو فاتورہ فیز 2 ای-انوائسنگ کی ویو 25 (Wave 25) نافذ ہو رہی ہے جو 187,500 ریال سے زائد سالانہ قابلِ ٹیکس آمدن والے کاروباروں کے لیے لازمی ہے۔'
    }
  ]
};

export const zatcaPenaltyWaiverPost: BlogPost = {
  id: 'zatca-penalty-waiver-december-31-2026-guide',
  category: 'Business',
  author: 'KSA Insights Tax & Regulatory Desk',
  date: 'December 4, 2026',
  images: [
    '/images/modern_riyadh_skyline_1790219268932.jpg',
    '/images/king_abdulaziz_palace_1790219249147.jpg'
  ],
  keywords: {
    en: [
      'ZATCA penalty waiver December 31 2026',
      'ZATCA cancellation of fines initiative 2026',
      'Saudi VAT penalty exemption checklist',
      'ZATCA June 30 2026 cutoff',
      'ZATCA installment plan request',
      'ZATCA CIT WHT RETT Excise Zakat Customs penalties',
      'ZATCA Wave 25 Fatoora February 2027',
      'Article 45 Saudi VAT fine exclusion'
    ],
    ar: [
      'مبادرة إلغاء الغرامات زاتكا 31 ديسمبر 2026',
      'تمديد مبادرة الإعفاء من الغرامات الضريبية 2026',
      'شروط إعفاء الغرامات هيئة الزكاة والضريبة والجمارك',
      'موعد 30 يونيو 2026 زاتكا',
      'تقسيط أصل الضريبة بوابة زاتكا',
      'غرامات المادة 45 ضريبة القيمة المضافة',
      'الموجة 25 الفوترة الإلكترونية 1 فبراير 2027'
    ],
    ur: [
      'زاتکا جرمانہ معافی 31 دسمبر 2026',
      'سعودی عرب ٹیکس ایمنسٹی اسکیم 2026',
      'زاتکا VAT انکم ٹیکس ودہولڈنگ جرمانے',
      '30 جون 2026 زاتکا آخری تاریخ',
      'زاتکا قسطوں کا طریقہ پورٹل',
      'فاتورہ ویو 25 فروری 2027'
    ]
  },
  title: {
    en: 'ZATCA Penalty Waiver Ends December 31, 2026: Complete Compliance Guide Across All 7 KSA Tax, Zakat & Customs Jurisdictions',
    ar: 'انتهاء مبادرة إعفاء الغرامات في زاتكا 31 ديسمبر 2026: الدليل الشامل لكافة الأنظمة الضريبية والزكوية والجمركية',
    ur: 'زاتکا جرمانہ معافی کی حتمی تاریخ 31 دسمبر 2026: سعودی عرب کے تمام 7 ٹیکس، زکوٰۃ اور کسٹمز شعبوں کا مکمل گائیڈ'
  },
  excerpt: {
    en: 'ZATCA’s 6-month Cancellation of Fines Initiative expires permanently on December 31, 2026. Check eligibility across VAT, CIT, WHT, Excise, RETT, Zakat, Customs & Fatoora with our interactive tool and Wave 25 action checklist.',
    ar: 'تنتهي مهلة مبادرة إلغاء الغرامات والإعفاء من العقوبات المالية في 31 ديسمبر 2026م. افحص أهليتك التفاعلية عبر كافة مجالات زاتكا (القيمة المضافة، الدخل، الاستقطاع، الانتقائية، التصرفات العقارية، الزكاة، الجمارك، والفوترة الإلكترونية).',
    ur: 'زاتکا کی 6 ماہ کی جرمانہ معافی مہم 31 دسمبر 2026 کو مستقل ختم ہو رہی ہے۔ VAT، کارپوریٹ و ودہولڈنگ ٹیکس، ایکسائز، رئیل اسٹیٹ، زکوٰۃ، کسٹمز اور فاتورہ ویو 25 کے لیے اپنا اسٹیٹس فوری چیک کریں۔'
  },
  content: {
    en: `
## 1. Executive Summary & The Hard December 31, 2026 Cutoff

> **Critical Deadline Alert:** The **Zakat, Tax and Customs Authority (ZATCA)** six-month extension of the **"Cancellation of Fines and Exemption of Financial Penalties Initiative"** expires permanently at midnight on **December 31, 2026**. Eligibility applies strictly to tax returns and payment obligations whose statutory due date fell **on or before June 30, 2026**—provided the taxpayer completes registration, submits all missing returns, and settles 100% of principal tax (or secures an approved installment plan) before the December 31 cutoff.

Most Saudi SMEs, foreign MISA-licensed subsidiaries, e-commerce sellers, and family holding groups interact with multiple revenue divisions inside ZATCA—not solely Value Added Tax. Understanding precisely how the December 31, 2026 amnesty treats **every field under ZATCA jurisdiction**—**VAT**, **Corporate Income Tax (CIT)**, **Withholding Tax (WHT)**, **Excise Tax**, **Real Estate Transaction Tax (RETT)**, **Zakat**, **Customs Duties**, and **Fatoora E-Invoicing**—prevents unexpected audit blocks, frozen bank facilities, and disqualified government tenders during 2027 year-end closing.

---

## 2. Covered vs. Excluded Breakdown Across All ZATCA Jurisdictions

ZATCA administers seven distinct revenue streams alongside nationwide electronic invoicing oversight. However, Ministerial exemption resolutions establish a firm statutory division between the **five commercial tax laws** eligible for administrative fine cancellation and separate frameworks governed by Zakat rules, Unified Customs legislation, or Article (45) field enforcement.

- **Eligible Commercial Tax Regimes (5 Laws):** Fines arising under **VAT (15%)**, **Corporate Income Tax (20% on non-Saudi shares)**, **Withholding Tax (5%–20% on cross-border services and royalties)**, **Excise Tax (50%–100% on tobacco, energy, and sweetened beverages)**, and **Real Estate Transaction Tax (5% on property transfers)** are 100% waivable when linked to due dates on or before June 30, 2026.
- **Mixed Saudi–Foreign Entity Rule:** Under Saudi tax law, a company owned jointly by Saudi/GCC nationals and foreign shareholders pays **Zakat (2.5%)** on the Saudi equity share and **CIT (20%)** on the foreign share. While Zakat follows its dedicated framework, that same mixed enterprise remains 100% eligible for fine cancellation on its CIT, VAT, WHT, Excise, and RETT balances.
- **Non-Tax & Enforcement Regimes:** **Customs clearance penalties (FASAH)** fall under the GCC Unified Customs Law rather than domestic tax amnesty rules, while **Article (45) VAT inspection penalties**—covering Fatoora e-invoicing noncompliance, missing QR codes, failure to display tax certificates, or obstructing inspectors—are permanently excluded.

### Table 1: Complete ZATCA Jurisdiction Coverage Matrix (Dec 31, 2026 Window)

| ZATCA Jurisdiction Field | Statutory Standard Rate | Covered by Dec 31, 2026 Waiver? | Key Legal Condition & Operational Boundary |
| :--- | :---: | :---: | :--- |
| **Value Added Tax (VAT)** | 15% standard | **Yes (100% eligible)** | Covers late registration, late filing, late payment & self-corrections due ≤ June 30, 2026 |
| **Corporate Income Tax (CIT)** | 20% non-Saudi share | **Yes (100% eligible)** | Covers delayed annual declarations and late tax payments due ≤ June 30, 2026 |
| **Withholding Tax (WHT)** | 5% – 20% cross-border | **Yes (100% eligible)** | Waives 1% monthly delay fines on foreign vendor remittances due ≤ June 30, 2026 |
| **Excise Tax** | 50% – 100% selective | **Yes (100% eligible)** | Waives registration, filing & payment fines on tobacco, energy & sweetened drinks |
| **Real Estate Transaction Tax (RETT)** | 5% property disposal | **Yes (100% eligible)** | Waives administrative late-filing/payment fines on pre-cutoff property transfers |
| **Zakat (Saudi/GCC Entities)** | 2.5% of Zakat base | **Separate Zakat Framework** | Governed by dedicated Zakat regulations; mixed firms still qualify on VAT/CIT/WHT |
| **Customs Duties (FASAH)** | GCC tariff schedule | **Excluded** | Governed by Unified Customs Law; tariff & clearance fines sit outside tax amnesty |
| **E-Invoicing (Fatoora / Art. 45)** | SAR 1,000 – 50,000+ | **Excluded** | Article 45 VAT field inspection & e-invoicing system fines are non-waivable |

*(Jurisdiction note: White Land Tax and municipal idle-land levies are administered by the Ministry of Municipalities and Housing, not ZATCA.)*

### Table 2: Statutory Penalty Rates vs. December 31, 2026 Amnesty Status

| Violation Category | Statutory ZATCA Fine Rate | Dec 31, 2026 Waiver Status | Critical Trap to Watch |
| :--- | :--- | :---: | :--- |
| **Late VAT Registration** | **SAR 10,000** fixed penalty | **Waived (100%)** | Must complete full ZATCA registration & file all overdue back-returns |
| **Late Tax Return Filing** | **5% to 25%** of unpaid/declared tax | **Waived (100%)** | Applies strictly to returns whose due date fell on or before June 30, 2026 |
| **Late Payment (VAT / CIT / WHT)** | **5%/month** (VAT) · **1%/30 days** (CIT/WHT) | **Waived (100%)** | Principal tax debt is **never** waived—100% must be paid or scheduled |
| **VAT Self-Correction / Amendment** | **50%** of tax difference | **Waived (100%)** | Applies when correcting underreported output tax voluntarily before an audit |
| **Article 45 & E-Invoicing Field Fines** | **SAR 1,000 – 50,000+** per violation | **Excluded (0%)** | Explicitly excluded under ZATCA initiative rules across all Waves |
| **Proven Tax Evasion** | **1x to 3x** evaded tax value | **Excluded (0%)** | Fraud and evasion assessments never qualify for fine cancellation |
| **Fines Paid Prior to Initiative** | Already settled via SADAD | **Excluded (Non-refundable)** | Previously cleared fines cannot be refunded or carried forward as credit |

---

## 3. Step-by-Step ZATCA Portal & Installment Plan Guide

Securing an automated penalty waiver requires completing all procedural steps inside the official **[ZATCA Taxpayer Portal (zatca.gov.sa)](https://zatca.gov.sa)** before **December 31, 2026**. Simply paying part of a balance or waiting for an automatic write-off without filing missing declarations will leave penalties active on your ledger.

1. **Audit Every Open Obligation Pre-June 30, 2026:** Sign in with your 10-digit Tax Identification Number (TIN) and open **Indirect Tax → VAT Returns**, **Direct Tax → Income & Withholding Tax**, and **Excise / RETT Dashboards**. Export a complete statement of unfiled returns, open invoices, and disputed assessments. Confirm each period's statutory due date carefully: for monthly VAT filers, May 2026 returns (due June 30, 2026) qualify, whereas June 2026 returns (due July 31, 2026) fall outside the cutoff.
2. **Finalize Mandatory Tax Registration:** Businesses that crossed the SAR 375,000 taxable revenue threshold (or SAR 187,500 voluntary registration / foreign entity threshold) or paid non-resident vendors for software licenses, consultancy, or management fees (triggering WHT) must finalize registration immediately so back-dated penalties fall under the amnesty umbrella.
3. **File All Overdue Returns & Voluntary Self-Corrections:** Submit every unfiled period electronically. If prior VAT returns overstated recoverable input VAT on exempt supplies or omitted B2B/B2C revenue prior to June 30, 2026, file an amended return voluntarily now. Filing a self-correction before ZATCA issues an audit assessment allows the statutory 50% understatement penalty to qualify for cancellation.
4. **Settle 100% Principal Tax OR Request an Installment Plan:**
   * **Full SADAD Settlement:** Generate SADAD payment bills strictly for the principal tax balance and clear them before December 31, 2026. Once principal settlement posts, eligible late-filing and late-payment fines drop automatically inside the financial statement view.
   * **Installment Plan Application:** When immediate cash flow cannot absorb the full principal liability, navigate to **Payments & Installments → Request Installment Plan** on the ZATCA portal **before December 31, 2026**. Attach audited or management financial statements, bank cash-flow summaries, and specify your proposed monthly schedule for ZATCA review.
5. **Protect Ongoing Compliance—What Voids the Waiver:** Even after ZATCA approves an installment plan, the exemption remains **conditional**. Defaulting on consecutive scheduled installments—or failing to file and pay ongoing 2026/2027 tax returns on time during the installment period—immediately **revokes the penalty waiver** and reinstates 100% of cancelled fines. If settled fines fail to clear from your dashboard, open an inquiry ticket on the portal or contact ZATCA via **Unified Call Center 19993**, **X (@Zatca_Care)**, or **info@zatca.gov.sa**.

---

## 4. ZATCA Wave 25 (Feb 1, 2027) & Post-Amnesty Compliance Risk

Closing historic tax fines by December 31, 2026 solves backward-looking liability—but Saudi compliance pressure intensifies immediately in the first quarter of 2027. Just **32 days after the amnesty expires, on February 1, 2027, Wave 25 of ZATCA’s Phase 2 Fatoora E-Invoicing Integration Mandate** becomes legally binding for every VAT-registered entity whose annual taxable revenue exceeded **SAR 187,500** in calendar year 2024 or 2025.

Unlike Phase 1 (which only required generating local PDF invoices with basic QR codes), Phase 2 mandates direct API integration between your accounting ERP or POS terminal and ZATCA's Fatoora platform using UBL 2.1 XML schemas, UUID tracking, cryptographic stamps, and real-time clearance for standard B2B tax invoices or 24-hour reporting for simplified B2C receipts.

* **Why Dec 31 and Feb 1 Are Linked:** Entering 2027 with unintegrated billing software exposes businesses to **Article 45 field fines**—which are **never covered** by ZATCA penalty waivers. At the same time, any late filings on Q3 2026 or Q4 2026 returns (whose due dates fell after July 1, 2026) attract full statutory 5%–25% late-filing and 5% monthly payment penalties with zero exemption options.
* **Cross-Platform Business Dependencies:** An active ZATCA fine block or missing compliance certificate directly disrupts **MISA foreign investment license renewals**, **Qiwa / MHRSD** work-permit eligibility, **Etimad** public procurement bids, and Saudi commercial bank credit renewals. Treating December 2026 as a unified year-end cleanup across old arrears and Fatoora Phase 2 readiness protects continuity across every government portal.

---

## 5. Frequently Asked Questions (ZATCA Dec 31, 2026 Waiver)

### When does ZATCA’s Cancellation of Fines Initiative permanently expire?
The current six-month extension authorized by the Minister of Finance runs from July 1, 2026 through **December 31, 2026**. Taxpayers must complete registration, submit all missing declarations, and settle 100% of principal tax (or submit an approved installment request) before midnight on December 31, 2026.

### Which taxes are included—and what about Zakat and Customs?
The initiative cancels eligible administrative fines across **VAT, Corporate Income Tax, Withholding Tax, Excise Tax, and RETT**. **Zakat (2.5%)** follows dedicated Zakat regulations, while **Customs duties (FASAH)** fall under the GCC Unified Customs Law outside this domestic tax amnesty.

### Why does June 30, 2026 matter?
ZATCA strictly limits the waiver to tax returns and payment obligations whose statutory due date fell **on or before June 30, 2026**. Any obligations due on or after July 1, 2026—including Q3 and Q4 2026 returns—are excluded and accrue standard fines.

### Are e-invoicing (Fatoora) or Article 45 penalties waived?
No. Financial penalties imposed under **Article (45) of the VAT Law**, field inspection citations, Fatoora e-invoicing noncompliance fines, and proven tax evasion penalties (1x–3x) are explicitly excluded from cancellation.

### What happens if a company defaults on a ZATCA installment plan in 2027?
Granting an installment plan freezes penalties conditionally. If a taxpayer misses scheduled installment payments or fails to keep new filings current, ZATCA revokes the waiver and restores all previously suspended fines in full.

### Does the initiative cancel the underlying principal tax or refund paid fines?
No. Taxpayers must pay **100% of principal tax due**. Only eligible unpaid administrative penalties are waived, and fines settled via SADAD before the initiative cannot be refunded or offset.

### What should businesses above SAR 187,500 prepare for on February 1, 2027?
Businesses whose taxable revenue exceeded **SAR 187,500** in 2024 or 2025 must integrate their ERP/POS systems with **Fatoora Phase 2 under Wave 25** by **February 1, 2027** to avoid non-waivable Article 45 enforcement penalties.

---

## 6. Year-End ZATCA Action Checklist & Advisory Review

Before **December 31, 2026**, CFOs, tax managers, and SME owners should finalize seven concrete control steps:

1. Reconcile **VAT, CIT, WHT, Excise, and RETT** ledgers for every period due on or before June 30, 2026.
2. Complete overdue registrations and file every missing declaration or voluntary VAT amendment on [zatca.gov.sa](https://zatca.gov.sa).
3. Pay 100% of principal tax via SADAD—or submit an official **Installment Plan** request with supporting financial statements before Dec 31.
4. Verify in your ZATCA financial dashboard that eligible fines reflect **SAR 0.00** and archive confirmation screenshots.
5. Audit foreign vendor contracts for missed **Withholding Tax** filings (5%–20%) before year-end statutory audits.
6. Test UBL 2.1 XML & cryptographic stamp integration if annual taxable revenue exceeds **SAR 187,500** ahead of **Wave 25 (Feb 1, 2027)**.
7. Store SADAD receipts and updated ZATCA clearance certificates for **MISA, Qiwa, Etimad**, and banking renewals.

Need hands-on tax reconciliation, installment plan preparation, or Wave 25 Fatoora technical onboarding before year-end? **[Book a ZATCA Year-End Compliance Consultation](/consultancy)** or **[Contact KSA Insights](/contact)**.
`,
    ar: `
## 1. الملخص التنفيذي والحد الزمني الحاسم (31 ديسمبر 2026م)

> **تنبيه الموعد النهائي:** تنتهي مهلة التمديد الساري لمدة ستة أشهر لـ **مبادرة إلغاء الغرامات والإعفاء من العقوبات المالية** الصادرة عن **هيئة الزكاة والضريبة والجمارك (زاتكا)** نهائياً في منتصف ليل **31 ديسمبر 2026م**. يقتصر الإعفاء بنسبة 100% حصرياً على الإقرارات والالتزامات الضريبية التي حل استحقاقها النظامي **في أو قبل 30 يونيو 2026م**، شريطة استكمال التسجيل ورفع جميع الإقرارات المتأخرة وسداد 100% من أصل الضريبة (أو اعتماد خطة تقسيط) قبل نهاية 31 ديسمبر 2026م.

تتعامل المنشآت الصغيرة والمتوسطة، والشركات الأجنبية المرخصة من وزارة الاستثمار (ميزا)، ومتاجر التجارة الإلكترونية، والمجموعات العائلية في المملكة مع عدة مسارات إيرادية داخل منظومة زاتكا وليس ضريبة القيمة المضافة وحدها. إن الفهم الدقيق لكيفية تعامل مبادرة 31 ديسمبر 2026 مع **كافة الأنظمة الخاضعة لاختصاص زاتكا** — وهي **ضريبة القيمة المضافة، وضريبة الدخل للشركات، وضريبة الاستقطاع، وضريبة السلع الانتقائية، وضريبة التصرفات العقارية، والزكاة، والرسوم الجمركية، والفوترة الإلكترونية (فاتورة)** — يحمي منشأتك من تعثر الإقفال المالي لعام 2026 وتوقف التسهيلات البنكية أو المنافسات الحكومية في 2027.

---

## 2. نطاق التغطية والاستثناءات عبر كافة مجالات زاتكا

تشرف هيئة الزكاة والضريبة والجمارك على سبعة أنظمة مالية رئيسية إضافةً إلى الرقابة الوطنية على الفوترة الإلكترونية. ومع ذلك، ترسم قرارات الإعفاء الوزارية حداً نظامياً واضحاً بين **الأنظمة الضريبية التجارية الخمسة** المشمولة بإلغاء الغرامات الإدارية وبين الأطر المستقلة الخاصة بالزكاة والجمارك والمخالفات الميدانية للمادة (45).

- **الأنظمة الضريبية الخمسة المشمولة بالإعفاء:** تسقط الغرامات بنسبة 100% في **ضريبة القيمة المضافة (15%)**، و**ضريبة الدخل على حصة غير السعوديين (20%)**، و**ضريبة الاستقطاع للمدفوعات الخارجية (5%–20%)**، و**ضريبة السلع الانتقائية (50%–100% على التبغ ومشروبات الطاقة والمشروبات المحلاة)**، و**ضريبة التصرفات العقارية (5%)** متى ارتبطت بفترات استحقاقها في أو قبل 30 يونيو 2026م.
- **قاعدة الشركات المختلطة (السعودية–الأجنبية):** تخضع الشركة المملوكة لشركاء سعوديين وأجانب معاً لنظام **الزكاة (2.5%)** على حصة الشريك السعودي، ولنظام **ضريبة الدخل (20%)** على حصة الشريك الأجنبي. ورغم خضوع الزكاة للائحتها المستقلة، تستفيد المنشأة المختلطة بالكامل من إعفاء الغرامات على ضريبة الدخل والقيمة المضافة والاستقطاع والانتقائية والتصرفات العقارية.
- **الأنظمة والغرامات المستبعدة:** تخضع **غرامات الجمارك ومنصة فسح** لنظام الجمارك الموحد لدول مجلس التعاون خارج نطاق المبادرة الضريبية، كما تُستبعد **غرامات المادة (45) من نظام القيمة المضافة** ومخالفات الفوترة الإلكترونية أو عدم عرض الشهادة الضريبية وإعاقة عمل المفتشين الميدانيين بصورة دائمة.

### الجدول الأول: مصفوفة اختصاصات زاتكا وموقفها من مبادرة 31 ديسمبر 2026

| المجال الخاضع لهيئة زاتكا | النسبة النظامية المعتمدة | مشمول في إعفاء 31 ديسمبر 2026؟ | الضابط النظامي والحدود التطبيقية |
| :--- | :---: | :---: | :--- |
| **ضريبة القيمة المضافة (VAT)** | 15% قياسية | **نعم (مشمول 100%)** | يشمل التأخر في التسجيل والإقرار والسداد وتصحيح الإقرارات المستحقة حتى 30 يونيو 2026 |
| **ضريبة الدخل للشركات (CIT)** | 20% لحصة غير السعوديين | **نعم (مشمول 100%)** | يشمل غرامات التأخر في الإقرار السنوي والسداد للفترات حتى 30 يونيو 2026 |
| **ضريبة الاستقطاع (WHT)** | 5% – 20% للمدفوعات الخارجية | **نعم (مشمول 100%)** | يعفي من غرامات 1% الشهرية على مدفوعات الموردين الدوليين حتى 30 يونيو 2026 |
| **ضريبة السلع الانتقائية** | 50% – 100% انتقائية | **نعم (مشمول 100%)** | يشمل غرامات التسجيل والإقرار والسداد لمنتجات الطاقة والتبغ والمشروبات المحلاة |
| **ضريبة التصرفات العقارية (RETT)** | 5% على التصرفات العقارية | **نعم (مشمول 100%)** | يشمل الغرامات الإدارية للتأخر في سداد وتوثيق الصفقات العقارية قبل 30 يونيو 2026 |
| **الزكاة الشرعية (المنشآت الوطنية)** | 2.5% من الوعاء الزكوي | **خاضعة للائحة الزكاة المستقلة** | تُدار وفق لائحة جباية الزكاة، وتستفيد المنشآت المختلطة في القيمة المضافة والدخل والاستقطاع |
| **الرسوم الجمركية (منصة فسح)** | التعريفة الجمركية الموحدة | **مستبعد** | يخضع لنظام الجمارك الموحد ولا تندرج مخالفاته ضمن مبادرة الإعفاء الضريبي |
| **الفوترة الإلكترونية / المادة 45** | 1,000 – 50,000+ ريال | **مستبعد** | مخالفات الضبط الميداني والمادة 45 من نظام القيمة المضافة مستثناة صراحةً |

*(ملاحظة اختصاصية: تخضع رسوم الأراضي البيضاء لاختصاص وزارة البلديات والإسكان وليس لهيئة الزكاة والضريبة والجمارك).*

### الجدول الثاني: نسب الغرامات النظامية مقابل حالة الإعفاء حتى 31 ديسمبر 2026

| نوع المخالفة الضريبية | مقدار الغرامة النظامية | حالة الإعفاء قبل 31 ديسمبر 2026 | تنبيه تنفيذي مهم |
| :--- | :--- | :---: | :--- |
| **التأخر في التسجيل بضريبة القيمة المضافة** | **10,000 ريال** غرامة ثابتة | **معفى بنسبة 100%** | يشترط استكمال التسجيل ورفع كافة الإقرارات السابقة |
| **التأخر في تقديم الإقرار الضريبي** | **5% إلى 25%** من الضريبة المستحقة | **معفى بنسبة 100%** | يطبق حصرياً على الإقرارات المستحقة في أو قبل 30 يونيو 2026 |
| **التأخر في سداد الضريبة** | **5%/شهر** (قيمة مضافة) · **1%/30 يوم** (دخل/استقطاع) | **معفى بنسبة 100%** | أصل الضريبة غير معفى ويجب سداده بالكامل أو تقسيطه |
| **تصحيح إقرار ضريبة القيمة المضافة** | **50%** من فرق الضريبة | **معفى بنسبة 100%** | يغطي التعديلات الطوعية قبل صدور ربط ضريبي أو فحص ميداني |
| **مخالفات المادة 45 والفوترة الميدانية** | **1,000 – 50,000+ ريال** | **مستبعد (0%)** | مستثناة صراحةً من قرارات تمديد المبادرة عبر جميع المراحل |
| **مخالفات التهرب الضريبي** | **من مثل إلى 3 أمثال** الضريبة | **مستبعد (0%)** | لا تشمل المبادرة أي حالات تهرب ضريبي أو تزوير مثبتة |
| **الغرامات المسددة قبل المبادرة** | مسددة فعلياً عبر سداد | **غير قابلة للاسترداد** | لا تُرد نقدياً ولا تُرحّل كرصيد دائن للفترات المستقبلية |

---

## 3. خطوات التنفيذ عبر بوابة زاتكا وطلب خطة التقسيط

يتطلب الاستفادة الفعلية من إسقاط الغرامات إتمام الإجراءات التالية داخل **[بوابة زاتكا الإلكترونية (zatca.gov.sa)](https://zatca.gov.sa)** قبل نهاية يوم **31 ديسمبر 2026م**؛ إذ لا تسقط الغرامات تلقائياً دون استكمال رفع جميع الإقرارات وتصفية أصل الضريبة.

1. **فحص كافة الالتزامات المستحقة حتى 30 يونيو 2026:** ادخل إلى حساب المكلف بالرقم المميز (TIN) وراجع قوائم **الضرائب غير المباشرة (القيمة المضافة)** و**الضرائب المباشرة (الدخل والاستقطاع)** و**الانتقائية والتصرفات العقارية**. تحقّق بدقة من تاريخ الاستحقاق النظامي لكل إقرار: فعلى سبيل المثال، إقرار شهر مايو 2026 الشهري (المستحق في 30 يونيو 2026) مشمول بالمبادرة، بينما إقرار شهر يونيو 2026 (المستحق في 31 يوليو 2026) يقع خارج نطاق الإعفاء.
2. **استكمال التسجيل الضريبي الإلزامي:** على المنشآت التي تجاوزت حد التسجيل الإلزامي لضريبة القيمة المضافة (375,000 ريال) أو دفعت لموردين غير مقيمين مقابل خدمات تقنية واستشارية خاضعة لضريبة الاستقطاع إتمام التسجيل فوراً لتندرج غرامات التأخر في التسجيل تحت مظلة المبادرة.
3. **رفع الإقرارات المتأخرة وطلبات التصحيح الطوعي:** قدّم جميع الإقرارات غير المرفوعة إلكترونياً، وإذا وُجدت أخطاء محاسبية في إقرارات القيمة المضافة السابقة لـ 30 يونيو 2026 (مثل زيادة خصم ضريبة المدخلات أو نقص التصريح عن مبيعات خاضعة للضريبة)، فبادر برفع إقرار معدل طوعياً الآن قبل بدء الفحص الميداني لتستفيد من إعفاء غرامة التعديل البالغة 50%.
4. **سداد 100% من أصل الضريبة أو طلب خطة تقسيط:**
   * **مسار السداد الكامل:** أصدر فواتير سداد لأصل الضريبة المستحق وسددها بالكامل قبل 31 ديسمبر 2026، لتُسقط البوابة الغرامات المؤهلة تلقائياً بعد تأكيد السداد.
   * **مسار خطة التقسيط:** عند تعذر السيولة الفورية، انتقل إلى **المدفوعات والتقسيط ← طلب خطة تقسيط** عبر بوابة زاتكا **قبل 31 ديسمبر 2026**، وأرفق القوائم المالية ومستندات التدفق النقدي الداعمة لجدولة السداد الشهري.
5. **الالتزام بشروط عدم إلغاء الإعفاء:** يظل الإعفاء مشروطاً حتى بعد موافقة زاتكا على التقسيط؛ إذ يؤدي التعثر عن سداد الأقساط المجدولة أو التأخر في تقديم وسداد الإقرارات الجارية خلال فترة التقسيط إلى **إلغاء الإعفاء وإعادة احتساب كافة الغرامات المعلقة فوراً**. وعند ظهور أي خلل فني في لوحة المدفوعات، تواصل عبر الرقم الموحد **19993** أو حساب **@Zatca_Care** أو البريد **info@zatca.gov.sa**.

---

## 4. استحقاق الموجة 25 للفوترة الإلكترونية (1 فبراير 2027) ومخاطر ما بعد المبادرة

يمثل إغلاق ملفات الغرامات قبل 31 ديسمبر 2026 معالجةً للالتزامات السابقة، لكن الرقابة التشغيلية تدخل مرحلة أكثر صرامة في بداية عام 2027؛ فبعد **32 يوماً فقط، وتحديداً في 1 فبراير 2027م، تبدأ الموجة الخامسة والعشرون (Wave 25) من المرحلة الثانية للفوترة الإلكترونية (الربط والتكامل)**، وتشمل كل منشأة مسجلة في ضريبة القيمة المضافة تجاوزت إيراداتها الخاضعة للضريبة **187,500 ريال** خلال عام 2024 أو 2025.

وبخلاف المرحلة الأولى التي اقتصرت على حفظ الفواتير إلكترونياً برمز QR، تفرض المرحلة الثانية ربطاً برمجياً مباشراً (API Integration) بين نظام المحاسبة (ERP/POS) ومنصة «فاتورة» عبر صيغة XML UBL 2.1 والختم التشفيري والاعتماد اللحظي لفواتير الأعمال (B2B).

* **الارتباط المباشر بين 31 ديسمبر و1 فبراير:** دخول عام 2027 بنظام نقاط بيع غير مربوط يعرّض المنشأة لمخالفات **المادة 45 الميدانية غير المشمولة بالإعفاء**، بالتزامن مع تطبيق الغرامات النظامية الكاملة (5%–25%) على أي تأخير في إقرارات الربعين الثالث والرابع لعام 2026.
* **الربط مع بقية المنصات الحكومية:** يتسبب وجود غرامات معلقة أو تعثر شهادة زاتكا في تعطيل **تجديد تراخيص وزارة الاستثمار (ميزا)**، وتقييم الامتثال في **منصة قوى**، والمشاركة في **منافسات منصة اعتماد**، وتجديد التسهيلات الائتمانية البنكية للشركات.

---

## 5. الأسئلة الشائعة حول مبادرة زاتكا (31 ديسمبر 2026)

### متى تنتهي مبادرة إلغاء الغرامات في زاتكا نهائياً؟
تنتهي المهلة النهائية للتمديد الحالي الممتد لستة أشهر يوم **31 ديسمبر 2026م**. ويجب إتمام التسجيل ورفع جميع الإقرارات المتأخرة وسداد 100% من أصل الضريبة أو تقديم طلب خطة تقسيط قبل منتصف ليل ذلك اليوم.

### هل تشمل المبادرة الزكاة والرسوم الجمركية؟
تغطي المبادرة غرامات الأنظمة الضريبية الخمسة (**القيمة المضافة، الدخل، الاستقطاع، الانتقائية، التصرفات العقارية**). أما **الزكاة (2.5%)** فتخضع للائحتها المستقلة، وتخضع **الجمارك (فسح)** لنظام الجمارك الموحد خارج نطاق المبادرة الضريبية.

### لماذا يُعد تاريخ 30 يونيو 2026م شرطاً أساسياً؟
تقصر المبادرة الإعفاء على الإقرارات والالتزامات التي حل استحقاقها النظامي في أو قبل **30 يونيو 2026م**، ولذلك فإن غرامات فترات النصف الثاني من عام 2026 لا يشملها الإعفاء.

### هل تسقط غرامات الفوترة الإلكترونية (فاتورة) أو المادة 45؟
لا، غرامات **المادة (45) من نظام ضريبة القيمة المضافة** ومخالفات الرقابة الميدانية والفوترة الإلكترونية وحالات التهرب الضريبي المثبتة (من مثل إلى 3 أمثال) مستثناة صراحةً من الإعفاء.

### ماذا يحدث عند التأخر عن سداد قسط في خطة التقسيط عام 2027؟
يبقى الإعفاء مشروطاً بالالتزام الكامل بجدول الأقساط والإقرارات الجارية؛ وأي تعثر في سداد الأقساط المعتمدة يؤدي إلى إلغاء الإعفاء وإعادة مطالبة المنشأة بكامل الغرامات المعلقة.

### هل تعفي المبادرة من أصل الضريبة أو ترد الغرامات المسددة؟
لا، يجب سداد **100% من أصل الضريبة المستحقة**؛ ويقتصر الإعفاء على الغرامات الإدارية غير المسددة، كما لا تُرد أي غرامات دُفعت قبل المبادرة.

### ما الاستحقاق المطلوب في 1 فبراير 2027 لمن تتجاوز إيراداتهم 187,500 ريال؟
يتعين على المنشآت التي تجاوزت إيراداتها الخاضعة للضريبة **187,500 ريال** في 2024 أو 2025 إتمام الربط والتكامل مع **المرحلة الثانية من الفوترة الإلكترونية (الموجة 25)** قبل **1 فبراير 2027م** لتجنب الغرامات الميدانية.

---

## 6. قائمة التحقق الختامية لنهاية العام وطلب الاستشارة

قبل إغلاق **31 ديسمبر 2026م**، تأكد من إتمام سبع خطوات تنفيذية أساسية:

1. مطابقة حسابات **القيمة المضافة والدخل والاستقطاع والانتقائية والتصرفات العقارية** لكافة الفترات المستحقة حتى 30 يونيو 2026.
2. استكمال التسجيل ورفع جميع الإقرارات المتأخرة والتعديلات الطوعية عبر [zatca.gov.sa](https://zatca.gov.sa).
3. سداد 100% من أصل الضريبة عبر نظام سداد، أو رفع طلب **خطة تقسيط** مدعوم بالقوائم المالية قبل 31 ديسمبر.
4. التحقق في لوحة المدفوعات من تصفير الغرامات المؤهلة إلى **0.00 ريال** وحفظ لقطات التوثيق.
5. مراجعة عقود الموردين الأجانب للتأكد من عدم وجود التزامات **ضريبة استقطاع (5%–20%)** غير مصرح عنها.
6. اختبار جاهزية الربط التقني (XML UBL 2.1) استعداداً للموجة 25 في **1 فبراير 2027** للمنشآت فوق **187,500 ريال**.
7. أرشفة إيصالات سداد وشهادات الامتثال اللازمة لتجديد **تراخيص ميزا وقوى ومنصة اعتماد** والتمويل البنكي.

هل تحتاج إلى مراجعة محاسبية عاجلة أو تقديم طلب تقسيط وتجهيز الربط للموجة 25؟ **[احجز استشارة امتثال زاتكا لنهاية العام](/consultancy)** أو **[تواصل مع فريق رؤى السعودية](/contact)**.
`,
    ur: `
## 1. خلاصہ اور 31 دسمبر 2026 کی حتمی آخری تاریخ

> **اہم ڈیڈلائن الرٹ:** **زکوٰۃ، ٹیکس اینڈ کسٹمز اتھارٹی (ZATCA)** کی **"جرمانوں کی منسوخی اور مالی سزاؤں سے استثنیٰ کی مہم"** کی 6 ماہ کی توسیع **31 دسمبر 2026** کی رات 12 بجے مستقل طور پر ختم ہو رہی ہے۔ اس اسکیم کے تحت 100% جرمانہ معافی صرف ان ٹیکس ریٹرنز اور ادائیگیوں پر لاگو ہوتی ہے جن کی مقررہ آخری تاریخ **30 جون 2026 یا اس سے پہلے** تھی—بشرطیکہ ٹیکس دہندہ رجسٹریشن مکمل کرے، تمام بقایا ریٹرنز جمع کرائے، اور 31 دسمبر 2026 سے پہلے 100% اصل ٹیکس ادا کرے یا منظور شدہ قسط پلان حاصل کرے۔

سعودی عرب میں کام کرنے والی SMEs، غیر ملکی سرمایہ کار کمپنیاں (MISA لائسنس یافتہ)، ای-کامرس کاروبار اور تجارتی گروپس صرف VAT ہی نہیں بلکہ زاتکا کے متعدد شعبوں سے منسلک ہوتے ہیں۔ سال 2026 کے اختتام پر یہ سمجھنا نہایت ضروری ہے کہ **زاتکا کے دائرہ اختیار میں آنے والے تمام شعبوں** (**VAT، کارپوریٹ انکم ٹیکس، ودہولڈنگ ٹیکس، ایکسائز ٹیکس، رئیل اسٹیٹ ٹرانزیکشن ٹیکس، زکوٰۃ، کسٹمز ڈیوٹی، اور فاتورہ ای-انوائسنگ**) کے ساتھ اس معافی کا قانونی سلوک کیا ہے، تاکہ 2027 میں بینک سہولیات اور سرکاری ٹینڈرز متاثر نہ ہوں۔

---

## 2. زاتکا کے تمام شعبوں میں شامل اور مستثنیٰ جرمانوں کی مکمل تفصیل

زاتکا مملکت میں سات بڑے ریونیو نظام اور قومی ای-انوائسنگ نفاذ کی نگرانی کرتا ہے، تاہم وزارتی فیصلے **پانچ تجارتی ٹیکس قوانین** کو جرمانہ معافی کے دائرے میں رکھتے ہیں جبکہ زکوٰۃ، کسٹمز اور آرٹیکل (45) کے فیلڈ جرمانوں کے لیے الگ قانونی ضابطے نافذ ہیں۔

- **معافی میں شامل پانچ تجارتی ٹیکس قوانین:** **VAT (15%)**، **کارپوریٹ انکم ٹیکس (غیر سعودی حصص پر 20%)**، **ودہولڈنگ ٹیکس (بیرونِ ملک ادائیگیوں پر 5%–20%)**، **ایکسائز ٹیکس (تمباکو، انرجی اور میٹھے مشروبات پر 50%–100%)**، اور **رئیل اسٹیٹ ٹرانزیکشن ٹیکس (جائیداد کی منتقلی پر 5%)** کے انتظامی جرمانے 100% معاف ہو سکتے ہیں اگر واجب الادا تاریخ 30 جون 2026 یا اس سے پہلے ہو۔
- **مکس سعودی–غیر ملکی کمپنیوں کا اصول:** سعودی قوانین کے تحت جس کمپنی میں سعودی اور غیر ملکی دونوں شراکت دار ہوں، وہ سعودی حصے پر **زکوٰۃ (2.5%)** اور غیر ملکی حصے پر **CIT (20%)** ادا کرتی ہے۔ زکوٰۃ الگ نظام کے تحت ہے، لیکن یہی مکس کمپنی اپنے CIT، VAT، WHT، ایکسائز اور RETT جرمانوں پر 100% معافی کی اہل رہتی ہے۔
- **مستثنیٰ شعبے اور فیلڈ جرمانے:** **کسٹمز ڈیوٹی (FASAH)** یونیفائیڈ کسٹمز قانون کے تحت ہے اور اس اسکیم سے باہر ہے، جبکہ **VAT قانون کے آرٹیکل (45)** کے تحت عائد فیلڈ انسپیکشن، فاتورہ سسٹم کی عدم تعمیل، سرٹیفکیٹ آویزاں نہ کرنے یا انسپکٹر کے کام میں رکاوٹ کے جرمانے مستقل طور پر مستثنیٰ ہیں۔

### جدول نمبر 1: زاتکا کے تمام شعبوں کی مکمل کوریج میٹرکس (31 دسمبر 2026)

| زاتکا دائرہ اختیار کا شعبہ | عمومی قانونی شرح | 31 دسمبر 2026 معافی میں شامل؟ | اہم قانونی شرط اور عملی دائرہ کار |
| :--- | :---: | :---: | :--- |
| **ویلیو ایڈڈ ٹیکس (VAT)** | 15% معیاری | **جی ہاں (100% اہل)** | تاخیر سے رجسٹریشن، ریٹرن، ادائیگی اور 30 جون 2026 تک کی تصحیح شامل ہے |
| **کارپوریٹ انکم ٹیکس (CIT)** | 20% غیر سعودی حصہ | **جی ہاں (100% اہل)** | 30 جون 2026 سے پہلے واجب الادا سالانہ ریٹرن و ادائیگی کے جرمانے معاف |
| **ودہولڈنگ ٹیکس (WHT)** | 5% – 20% غیر ملکی ادائیگیاں | **جی ہاں (100% اہل)** | غیر ملکی خدمات کی ادائیگیوں پر ماہانہ 1% تاخیری جرمانے معاف |
| **ایکسائز ٹیکس (Excise Tax)** | 50% – 100% منتخب اشیا | **جی ہاں (100% اہل)** | تمباکو، انرجی اور میٹھے مشروبات کے رجسٹریشن و ادائیگی جرمانے شامل ہیں |
| **رئیل اسٹیٹ ٹرانزیکشن ٹیکس (RETT)** | 5% جائیداد منتقلی | **جی ہاں (100% اہل)** | 30 جون 2026 تک کی پراپرٹی ٹرانزیکشنز کے انتظامی تاخیری جرمانے معاف |
| **زکوٰۃ (سعودی/GCC حصص)** | 2.5% زکوٰۃ بیس | **الگ زکوٰۃ قانون** | زکوٰۃ اپنی الگ لائحہ عمل کے تحت ہے؛ مکس کمپنیاں VAT/CIT/WHT پر معافی لے سکتی ہیں |
| **کسٹمز ڈیوٹی (FASAH)** | GCC کسٹمز ٹیرف | **مستثنیٰ (شامل نہیں)** | یونیفائیڈ کسٹمز قانون کے تحت ہے؛ کسٹمز جرمانے ٹیکس ایمنسٹی میں شامل نہیں |
| **ای-انوائسنگ (فاتورہ / آرٹیکل 45)** | 1,000 – 50,000+ ریال | **مستثنیٰ (شامل نہیں)** | VAT آرٹیکل 45 اور فیلڈ انسپیکشن کے جرمانے معاف نہیں ہوتے |

*(وضاحت: وائٹ لینڈ ٹیکس (White Land Tax) وزارتِ بلدیات و ہاؤسنگ کے تحت آتا ہے، زاتکا کے دائرہ اختیار میں نہیں۔)*

### جدول نمبر 2: قانونی جرمانوں کی شرح بمقابلہ 31 دسمبر 2026 معافی اسٹیٹس

| خلاف ورزی کی قسم | زاتکا قانونی جرمانہ شرح | 31 دسمبر 2026 معافی کی حیثیت | توجہ طلب اہم نکتہ |
| :--- | :--- | :---: | :--- |
| **تاخیر سے VAT رجسٹریشن** | **10,000 ریال** مقررہ جرمانہ | **100% معاف** | مکمل رجسٹریشن اور تمام سابقہ ریٹرنز جمع کرانا لازم ہے |
| **تاخیر سے ٹیکس ریٹرن جمع کرانا** | واجب الادا ٹیکس کا **5% تا 25%** | **100% معاف** | صرف 30 جون 2026 یا اس سے پہلے واجب الادا ریٹرنز پر لاگو |
| **تاخیر سے ٹیکس ادائیگی** | **5% ماہانہ** (VAT) · **1% فی 30 دن** (CIT/WHT) | **100% معاف** | اصل ٹیکس معاف نہیں ہوتا؛ 100% ادا یا قسط بند کرنا لازمی ہے |
| **VAT ریٹرن کی تصحیح / ترمیم** | ٹیکس فرق کا **50%** | **100% معاف** | آڈٹ سے پہلے رضاکارانہ تصحیح پر جرمانہ معاف ہو جاتا ہے |
| **آرٹیکل 45 اور ای-انوائسنگ فیلڈ جرمانے** | **1,000 تا 50,000+ ریال** | **مستثنیٰ (0%)** | زاتکا کی شرائط میں واضح طور پر معافی سے باہر رکھا گیا ہے |
| **ثابت شدہ ٹیکس چوری (Evasion)** | ٹیکس کا **1 تا 3 گنا** | **مستثنیٰ (0%)** | فراڈ یا ٹیکس چوری کے مقدمات کبھی معاف نہیں ہوتے |
| **پہلے سے ادا شدہ جرمانے** | سداد سے پہلے ادا کیے جا چکے | **ناقابلِ واپسی** | سابقہ ادا شدہ جرمانے ریفنڈ یا ایڈجسٹ نہیں کیے جا سکتے |

---

## 3. زاتکا پورٹل پر عملدرآمد اور قسطوں (Installment) کا طریقہ کار

جرمانوں کی خودکار معافی حاصل کرنے کے لیے **[زاتکا پورٹل (zatca.gov.sa)](https://zatca.gov.sa)** پر **31 دسمبر 2026** سے پہلے تمام درج ذیل اقدامات مکمل کرنا لازمی ہے؛ بقایا ریٹرنز جمع کرائے بغیر جرمانے خود بخود ختم نہیں ہوتے:

1. **30 جون 2026 تک کے تمام بقایا ریٹرنز چیک کریں:** اپنے 10 ہندسوں کے TIN نمبر سے لاگ ان ہو کر **Indirect Tax (VAT)**، **Direct Tax (CIT/WHT)** اور **Excise / RETT** سیکشنز کا جائزہ لیں۔ ہر ریٹرن کی مقررہ آخری تاریخ کی تصدیق کریں؛ مثلاً ماہانہ VAT فائلرز کے لیے مئی 2026 کا ریٹرن (آخری تاریخ 30 جون 2026) معافی کا اہل ہے، جبکہ جون 2026 کا ریٹرن (آخری تاریخ 31 جولائی 2026) اسکیم سے باہر ہے۔
2. **لازمی ٹیکس رجسٹریشن مکمل کریں:** جن کاروباروں کی سالانہ آمدن 375,000 ریال کی حد سے تجاوز کر گئی ہو یا جنہوں نے سافٹ ویئر، کنسلٹنسی یا مینجمنٹ فیس کی مد میں بیرونِ ملک غیر مقیم کمپنیوں کو ادائیگیاں کی ہوں (جن پر WHT لاگو ہوتا ہے)، وہ فوراً رجسٹریشن مکمل کریں تاکہ تاخیری رجسٹریشن کا جرمانہ معافی میں شامل ہو سکے۔
3. **تاخیر شدہ ریٹرنز اور رضاکارانہ تصحیح جمع کرائیں:** تمام غیر جمع شدہ ریٹرنز آن لائن اپلوڈ کریں۔ اگر 30 جون 2026 سے پہلے کے VAT ریٹرنز میں کوئی حسابی غلطی تھی تو آڈٹ نوٹس آنے سے پہلے ابھی ترمیمی ریٹرن جمع کرا دیں تاکہ 50% ترمیمی جرمانہ بھی معاف ہو جائے۔
4. **100% اصل ٹیکس ادا کریں یا قسط پلان کی درخواست دیں:**
   * **مکمل ادائیگی کا راستہ:** صرف اصل ٹیکس رقم کا سداد (SADAD) بل بنا کر 31 دسمبر 2026 سے پہلے ادا کر دیں؛ ادائیگی پوسٹ ہوتے ہی اہل جرمانے ڈیش بورڈ سے خودکار طور پر ختم ہو جائیں گے۔
   * **قسط پلان کی درخواست:** اگر فوری نقد رقم دستیاب نہیں تو **31 دسمبر 2026 سے پہلے** پورٹل میں **Payments & Installments → Request Installment Plan** پر جا کر مالیاتی اسٹیٹمنٹس اور کیش فلو کی تفصیلات کے ساتھ ماہانہ قسط پلان کی درخواست جمع کرائیں۔
5. **قسطوں کی پابندی اور معافی منسوخ ہونے کے خطرات:** قسط پلان منظور ہونے کے بعد بھی معافی **مشروط** رہتی ہے۔ اگر ٹیکس دہندہ مسلسل قسطیں ادا کرنے میں ناکام رہے یا قسطوں کے دوران نئے 2026/2027 ریٹرنز وقت پر جمع نہ کرائے تو **معافی فوری منسوخ** ہو جاتی ہے اور تمام پرانے جرمانے واپس لاگو ہو جاتے ہیں۔ تکنیکی مدد کے لیے ہیلپ لائن **19993**، **@Zatca_Care** یا **info@zatca.gov.sa** سے رابطہ کریں۔

---

## 4. فاتورہ ویو 25 (یکم فروری 2027) اور سالِ نو کا خطرہ

31 دسمبر 2026 کو پرانے جرمانے صاف کروانا ماضی کے بقایا جات حل کرتا ہے، مگر 2027 کی پہلی سہ ماہی میں نگرانی مزید سخت ہو رہی ہے۔ ایمنسٹی ختم ہونے کے صرف **32 دن بعد یکم فروری 2027** کو زاتکا ای-انوائسنگ (فاتورہ) فیز 2 کی **ویو 25 (Wave 25)** نافذ ہو رہی ہے، جو ہر اس VAT رجسٹرڈ کاروبار پر لازم ہے جس کی 2024 یا 2025 میں سالانہ قابلِ ٹیکس آمدن **187,500 ریال** سے زیادہ تھی۔

فیز 1 کے برعکس (جو صرف مقامی QR کوڈ اور PDF پر مشتمل تھا)، فیز 2 میں آپ کے ERP یا POS سافٹ ویئر کا زاتکا کے فاتورہ سسٹم سے براہِ راست API انٹیگریشن، XML UBL 2.1 فارمیٹ، UUID اور کرپٹوگرافک اسٹیمپ لازمی ہے۔

* **31 دسمبر اور یکم فروری کا باہمی تعلق:** بغیر انٹیگریشن کے 2027 میں داخل ہونے سے **آرٹیکل 45 کے فیلڈ جرمانے** عائد ہو سکتے ہیں جو کبھی معاف نہیں ہوتے، جبکہ Q3 اور Q4 2026 کے تاخیر شدہ ریٹرنز پر بھی مکمل قانونی جرمانے لاگو ہوں گے۔
* **دیگر سرکاری پلیٹ فارمز پر اثر:** زاتکا کے بقایا جرمانے یا کلیئرنس سرٹیفکیٹ کی عدم دستیابی **MISA لائسنس کی تجدید**، **قوی (Qiwa)** ورک پرمٹس، **اعتماد (Etimad)** سرکاری ٹینڈرز اور کارپوریٹ بینک قرضوں کو براہِ راست روک سکتی ہے۔

---

## 5. زاتکا جرمانہ معافی 2026 سے متعلق عام سوالات (FAQs)

### زاتکا کی جرمانہ معافی کی مہم مستقل طور پر کب ختم ہو رہی ہے؟
وزیرِ خزانہ کی منظور کردہ 6 ماہ کی توسیعی اسکیم **31 دسمبر 2026** کی رات 12 بجے ختم ہو جائے گی۔ تمام بقایا ریٹرنز اور 100% اصل ٹیکس (یا قسط پلان درخواست) اس تاریخ سے پہلے مکمل کرنا لازمی ہے۔

### کیا اس اسکیم میں زکوٰۃ اور کسٹمز شامل ہیں؟
یہ اسکیم **VAT، کارپوریٹ انکم ٹیکس، ودہولڈنگ ٹیکس، ایکسائز ٹیکس اور RETT** کے جرمانے معاف کرتی ہے۔ **زکوٰۃ (2.5%)** کا نظام الگ ہے اور **کسٹمز ڈیوٹی (FASAH)** یونیفائیڈ کسٹمز قانون کے تحت آتی ہے۔

### 30 جون 2026 کی تاریخ کیوں اہم ہے؟
معافی صرف ان ریٹرنز اور ادائیگیوں پر ملتی ہے جن کی مقررہ آخری تاریخ **30 جون 2026 یا اس سے پہلے** تھی۔ یکم جولائی 2026 یا اس کے بعد کے Q3/Q4 ریٹرنز اس اسکیم میں شامل نہیں۔

### کیا ای-انوائسنگ (فاتورہ) یا آرٹیکل 45 جرمانے معاف ہوں گے؟
نہیں۔ **VAT قانون کے آرٹیکل 45** کے فیلڈ انسپیکشن جرمانے، فاتورہ سسٹم جرمانے، ٹیکس چوری (1x–3x) اور پہلے سے ادا شدہ جرمانے اس اسکیم سے واضح طور پر مستثنیٰ ہیں۔

### اگر 2027 میں منظور شدہ قسط وقت پر ادا نہ ہو تو کیا ہوگا؟
قسط پلان کی شرائط ٹوٹنے یا نئے ریٹرنز میں تاخیر کی صورت میں زاتکا جرمانہ معافی منسوخ کر دیتا ہے اور تمام منجمد جرمانے دوبارہ لاگو ہو جاتے ہیں۔

### کیا اصل ٹیکس رقم معاف ہوتی ہے یا پرانے ادا شدہ جرمانے واپس ملتے ہیں؟
نہیں، **100% اصل ٹیکس** ادا کرنا لازم ہے؛ صرف اہل غیر ادا شدہ انتظامی جرمانے معاف ہوتے ہیں اور سداد سے پہلے ادا کیے گئے جرمانے ریفنڈ نہیں ہوتے۔

### 187,500 ریال سے زائد آمدن والے کاروباروں کو یکم فروری 2027 کے لیے کیا تیاری کرنی چاہیے؟
2024 یا 2025 میں **187,500 ریال** سے زائد قابلِ ٹیکس آمدن والے تمام کاروباروں کو **یکم فروری 2027** سے پہلے **فاتورہ فیز 2 (Wave 25)** انٹیگریشن مکمل کرنا لازمی ہے۔

---

## 6. سال کے اختتام کا ایکشن چیک لسٹ اور مشاورت

**31 دسمبر 2026** سے پہلے تمام CFOs اور کاروباری مالکان یہ 7 نکات مکمل کریں:

1. 30 جون 2026 تک کے **VAT، CIT، WHT، ایکسائز اور RETT** کھاتوں کا مکمل آڈٹ کریں۔
2. [zatca.gov.sa](https://zatca.gov.sa) پر بقایا رجسٹریشن، تمام تاخیر شدہ ریٹرنز اور رضاکارانہ VAT تصحیحات جمع کرائیں۔
3. سداد کے ذریعے 100% اصل ٹیکس ادا کریں یا 31 دسمبر سے پہلے مالیاتی اسٹیٹمنٹس کے ساتھ **قسط پلان** جمع کرائیں۔
4. پورٹل ڈیش بورڈ پر تصدیق کریں کہ اہل جرمانے **0.00 ریال** ہو چکے ہیں اور اسکرین شاٹس محفوظ کریں۔
5. غیر ملکی کمپنیوں سے معاہدوں کا جائزہ لیں تاکہ کوئی **ودہولڈنگ ٹیکس (5%–20%)** باقی نہ رہے۔
6. اگر سالانہ آمدن **187,500 ریال** سے زائد ہے تو **یکم فروری 2027 (Wave 25)** کے لیے XML/POS انٹیگریشن ٹیسٹ کریں۔
7. **MISA، قوی، اعتماد** اور بینک تجدید کے لیے سداد رسیدیں اور کلیئرنس سرٹیفکیٹس محفوظ کریں۔

کیا آپ کو سال کے اختتام سے پہلے زاتکا آڈٹ، قسط پلان یا فاتورہ ویو 25 انٹیگریشن میں مدد درکار ہے؟ **[زاتکا سالانہ کمپلائنس مشاورت بُک کریں](/consultancy)** یا **[کے ایس اے انسائٹس سے رابطہ کریں](/contact)**۔
`
  }
};
