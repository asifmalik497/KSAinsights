import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Calculator,
  Building2,
  CalendarClock,
  FileWarning,
  Wallet,
  ArrowRight,
  RotateCcw,
  Landmark
} from 'lucide-react';

type JurisdictionField =
  | 'vat'
  | 'cit'
  | 'wht'
  | 'excise'
  | 'rett'
  | 'zakat'
  | 'customs'
  | 'einvoicing_art45';

type DueDateWindow = 'pre_cutoff' | 'post_cutoff';

type ViolationType =
  | 'late_reg'
  | 'late_filing'
  | 'late_payment'
  | 'vat_correction'
  | 'field_art45'
  | 'evasion'
  | 'already_paid';

type SettlementStatus = 'full_pay' | 'installment_plan' | 'unsettled';

interface LangStrings {
  badge: string;
  title: string;
  subtitle: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  step4Title: string;
  calcTitle: string;
  principalLabel: string;
  monthsLabel: string;
  resetBtn: string;
  verdictEligible: string;
  verdictConditional: string;
  verdictExcluded: string;
  waivableLabel: string;
  principalPayableLabel: string;
  deadlineNote: string;
  actionPlanTitle: string;
  ctaText: string;
  fields: Record<JurisdictionField, { label: string; tag: string }>;
  dates: Record<DueDateWindow, { label: string; sub: string }>;
  violations: Record<ViolationType, { label: string }>;
  settlements: Record<SettlementStatus, { label: string; sub: string }>;
}

const COPY: Record<'en' | 'ar' | 'ur', LangStrings> = {
  en: {
    badge: 'ZATCA Dec 31, 2026 Interactive Tool',
    title: 'ZATCA Penalty Waiver Eligibility Checker & Fine Estimator',
    subtitle:
      'Covers all 7 KSA revenue & regulatory domains under ZATCA jurisdiction (VAT, CIT, WHT, Excise, RETT, Zakat, Customs & Fatoora). Select your status in 4 clicks for an instant verdict.',
    step1Title: '1. Select ZATCA Jurisdiction Field',
    step2Title: '2. Return / Obligation Due Date',
    step3Title: '3. Violation / Penalty Type',
    step4Title: '4. Principal Debt Settlement Plan (Before Dec 31, 2026)',
    calcTitle: 'Optional Penalty Exposure Estimator (SAR)',
    principalLabel: 'Estimated Principal Tax Due (SAR)',
    monthsLabel: 'Months Delayed',
    resetBtn: 'Reset Checker',
    verdictEligible: 'ELIGIBLE: 100% Fine Exemption Available',
    verdictConditional: 'CONDITIONAL / SEPARATE REGIME: Verify Scope Before Filing',
    verdictExcluded: 'EXCLUDED: Not Covered by the Dec 31, 2026 Tax Amnesty',
    waivableLabel: 'Estimated Waivable Penalties (If Conditions Met)',
    principalPayableLabel: 'Principal Debt Still Required',
    deadlineNote: 'Hard Statutory Cutoff: Submit & settle (or request installment) by December 31, 2026',
    actionPlanTitle: 'Recommended Action Plan',
    ctaText: 'Book ZATCA Compliance & Amnesty Audit',
    fields: {
      vat: { label: 'VAT (Value Added Tax)', tag: '15% Tax Law' },
      cit: { label: 'Corporate Income Tax (CIT)', tag: '20% Tax Law' },
      wht: { label: 'Withholding Tax (WHT)', tag: '5%–20% Cross-Border' },
      excise: { label: 'Excise Tax', tag: '50%–100% Selective' },
      rett: { label: 'Real Estate Transaction Tax (RETT)', tag: '5% Property' },
      zakat: { label: 'Zakat (2.5% Base)', tag: 'Separate Zakat Regime' },
      customs: { label: 'Customs Duties & Clearance', tag: 'Unified Customs Law' },
      einvoicing_art45: { label: 'E-Invoicing (Fatoora) / Art. 45', tag: 'Field Inspection' }
    },
    dates: {
      pre_cutoff: {
        label: 'Due On or Before June 30, 2026',
        sub: 'Falls inside the Dec 31, 2026 extension eligibility window'
      },
      post_cutoff: {
        label: 'Due After June 30, 2026',
        sub: 'Q3/Q4 2026 returns & obligations due from July 1, 2026 onward'
      }
    },
    violations: {
      late_reg: { label: 'Late Tax Registration' },
      late_filing: { label: 'Late Return Filing (5%–25%)' },
      late_payment: { label: 'Late Tax Payment (5%/mo VAT · 1%/30d CIT)' },
      vat_correction: { label: 'Self-Correction of Previous Return' },
      field_art45: { label: 'Article 45 / E-Invoicing Field Fine' },
      evasion: { label: 'Tax Evasion Penalty (1x–3x)' },
      already_paid: { label: 'Fine Already Paid Before Initiative' }
    },
    settlements: {
      full_pay: {
        label: 'Pay 100% Principal Tax Now',
        sub: 'Settle full principal via SADAD before Dec 31, 2026'
      },
      installment_plan: {
        label: 'Request ZATCA Installment Plan',
        sub: 'Apply on ZATCA portal before Dec 31, 2026 & pay on schedule'
      },
      unsettled: {
        label: 'Cannot File or Settle Principal Yet',
        sub: 'Returns unfiled or principal unpaid past deadline'
      }
    }
  },
  ar: {
    badge: 'أداة زاتكا التفاعلية — مهلة 31 ديسمبر 2026',
    title: 'فاحص أهلية مبادرة إلغاء الغرامات وحاسبة التوفير الضريبي',
    subtitle:
      'يشمل كافة القطاعات الخاضعة لاختصاص هيئة الزكاة والضريبة والجمارك (القيمة المضافة، ضريبة الدخل، الاستقطاع، الانتقائية، التصرفات العقارية، الزكاة، الجمارك، والفوترة الإلكترونية).',
    step1Title: '1. اختر المجال الخاضع لهيئة الزكاة والضريبة والجمارك',
    step2Title: '2. تاريخ استحقاق الإقرار أو الالتزام',
    step3Title: '3. نوع المخالفة أو الغرامة المالية',
    step4Title: '4. خطة سداد أصل الدين (قبل 31 ديسمبر 2026)',
    calcTitle: 'حاسبة تقديرية للغرامات النظامية المحتملة (ريال سعودي)',
    principalLabel: 'أصل الضريبة المستحق تقديرياً (ريال)',
    monthsLabel: 'عدد أشهر التأخير',
    resetBtn: 'إعادة ضبط الفاحص',
    verdictEligible: 'مؤهل: إعفاء بنسبة 100% من الغرامات المشمولة',
    verdictConditional: 'حالة مشروطة أو نظام منفصل: تحقق قبل التقديم',
    verdictExcluded: 'مستبعد: غير مشمول في مبادرة الإعفاء المنتهية في 31 ديسمبر 2026',
    waivableLabel: 'الغرامات التقديرية القابلة للإعفاء',
    principalPayableLabel: 'أصل الضريبة الواجب سداده',
    deadlineNote: 'الموعد النهائي الحاسم: تقديم الإقرارات وسداد الأصل أو طلب التقسيط قبل 31 ديسمبر 2026',
    actionPlanTitle: 'خطة العمل الموصى بها',
    ctaText: 'احجز مراجعة امتثال زاتكا قبل نهاية العام',
    fields: {
      vat: { label: 'ضريبة القيمة المضافة (VAT)', tag: '15% نظام الضريبة' },
      cit: { label: 'ضريبة الدخل للشركات (CIT)', tag: '20% نظام الدخل' },
      wht: { label: 'ضريبة الاستقطاع (WHT)', tag: '5%–20% مدفوعات خارجية' },
      excise: { label: 'ضريبة السلع الانتقائية', tag: '50%–100%' },
      rett: { label: 'ضريبة التصرفات العقارية (RETT)', tag: '5% عقارات' },
      zakat: { label: 'الزكاة الشرعية (2.5%)', tag: 'لائحة الزكاة المستقلة' },
      customs: { label: 'الرسوم الجمركية والفسح', tag: 'نظام الجمارك الموحد' },
      einvoicing_art45: { label: 'الفوترة الإلكترونية / المادة 45', tag: 'ضبط ميداني' }
    },
    dates: {
      pre_cutoff: {
        label: 'مستحق في أو قبل 30 يونيو 2026م',
        sub: 'يقع ضمن النطاق الزمني لتمديد مبادرة 31 ديسمبر 2026'
      },
      post_cutoff: {
        label: 'مستحق بعد 30 يونيو 2026م',
        sub: 'إقرارات الربع الثالث والرابع 2026 المستحقة من 1 يوليو 2026 فأكثر'
      }
    },
    violations: {
      late_reg: { label: 'التأخر في التسجيل الضريبي' },
      late_filing: { label: 'التأخر في تقديم الإقرار (5%–25%)' },
      late_payment: { label: 'التأخر في سداد الضريبة (5%/شهر أو 1%/30 يوم)' },
      vat_correction: { label: 'تعديل وتصحيح إقرار ضريبي سابق' },
      field_art45: { label: 'مخالفة المادة 45 / الفوترة الميدانية' },
      evasion: { label: 'غرامة تهرب ضريبي (1x–3x)' },
      already_paid: { label: 'غرامة مسددة فعلياً قبل المبادرة' }
    },
    settlements: {
      full_pay: {
        label: 'سداد أصل الضريبة بالكامل الآن',
        sub: 'سداد الأصل عبر سداد قبل 31 ديسمبر 2026'
      },
      installment_plan: {
        label: 'التقدم بطلب تقسيط عبر بوابة زاتكا',
        sub: 'تقديم طلب خطة التقسيط قبل 31 ديسمبر 2026 والالتزام بالأقساط'
      },
      unsettled: {
        label: 'عدم تقديم الإقرار أو عدم السداد',
        sub: 'إقرارات غير مرفوعة أو أصل ضريبة متأخر دون خطة تقسيط'
      }
    }
  },
  ur: {
    badge: 'زاتکا 31 دسمبر 2026 انٹرایکٹو ٹول',
    title: 'زاتکا جرمانہ معافی اہلیت چیکر اور تخمینہ کیلکولیٹر',
    subtitle:
      'زاتکا کے دائرہ اختیار میں آنے والے تمام 7 شعبوں کا احاطہ (VAT، کارپوریٹ ٹیکس، ودہولڈنگ ٹیکس، ایکسائز، رئیل اسٹیٹ ٹیکس، زکوٰۃ، کسٹمز اور فاتورہ ای-انوائسنگ)۔ فوری نتیجے کے لیے 4 مراحل منتخب کریں۔',
    step1Title: '1. زاتکا ٹیکس یا ریگولیٹری شعبہ منتخب کریں',
    step2Title: '2. ٹیکس ریٹرن کی مقررہ تاریخ (Due Date)',
    step3Title: '3. خلاف ورزی یا جرمانے کی نوعیت',
    step4Title: '4. اصل ٹیکس کی ادائیگی کا منصوبہ (31 دسمبر 2026 سے پہلے)',
    calcTitle: 'ممکنہ قانونی جرمانے کا تخمینہ (سعودی ریال)',
    principalLabel: 'اصل واجب الادا ٹیکس رقم (SAR)',
    monthsLabel: 'تاخیر کے مہینے',
    resetBtn: 'دوبارہ سیٹ کریں',
    verdictEligible: 'اہل: اہل جرمانوں میں 100% معافی دستیاب ہے',
    verdictConditional: 'مشروط / الگ قانون: فائلنگ سے پہلے دائرہ کار چیک کریں',
    verdictExcluded: 'مستثنیٰ: 31 دسمبر 2026 کی ٹیکس ایمنسٹی میں شامل نہیں',
    waivableLabel: 'معافی کے قابل تخمینی جرمانہ',
    principalPayableLabel: 'اصل ٹیکس جو لازمی ادا کرنا ہوگا',
    deadlineNote: 'حتمی آخری تاریخ: 31 دسمبر 2026 تک تمام ریٹرنز جمع کروائیں اور اصل ٹیکس ادا یا قسط بند کروائیں',
    actionPlanTitle: 'تجویز کردہ عملی اقدامات',
    ctaText: 'سال کے اختتام سے پہلے زاتکا آڈٹ بُک کریں',
    fields: {
      vat: { label: 'ویلیو ایڈڈ ٹیکس (VAT)', tag: '15% ٹیکس قانون' },
      cit: { label: 'کارپوریٹ انکم ٹیکس (CIT)', tag: '20% انکم ٹیکس' },
      wht: { label: 'ودہولڈنگ ٹیکس (WHT)', tag: '5%–20% بیرونِ ملک ادائیگیاں' },
      excise: { label: 'ایکسائز ٹیکس (Excise)', tag: '50%–100%' },
      rett: { label: 'رئیل اسٹیٹ ٹرانزیکشن ٹیکس (RETT)', tag: '5% پراپرٹی' },
      zakat: { label: 'زکوٰۃ (2.5% بیس)', tag: 'الگ زکوٰۃ نظام' },
      customs: { label: 'کسٹمز ڈیوٹی اور کلیئرنس', tag: 'یونیفائیڈ کسٹمز قانون' },
      einvoicing_art45: { label: 'ای-انوائسنگ (فاتورہ) / آرٹیکل 45', tag: 'فیلڈ انسپیکشن' }
    },
    dates: {
      pre_cutoff: {
        label: '30 جون 2026 کو یا اس سے پہلے واجب الادا',
        sub: '31 دسمبر 2026 کی توسیعی معافی ونڈو میں شامل'
      },
      post_cutoff: {
        label: '30 جون 2026 کے بعد واجب الادا',
        sub: 'یکم جولائی 2026 اور اس کے بعد کی مدت کے ٹیکس ریٹرنز'
      }
    },
    violations: {
      late_reg: { label: 'تاخیر سے ٹیکس رجسٹریشن' },
      late_filing: { label: 'ریٹرن جمع کرانے میں تاخیر (5%–25%)' },
      late_payment: { label: 'ٹیکس ادائیگی میں تاخیر (5% ماہانہ / 1% فی 30 دن)' },
      vat_correction: { label: 'سابقہ VAT ریٹرن کی خودکار تصحیح' },
      field_art45: { label: 'آرٹیکل 45 / ای-انوائسنگ فیلڈ جرمانہ' },
      evasion: { label: 'ٹیکس چوری کا جرمانہ (1x–3x)' },
      already_paid: { label: 'پہلے سے ادا شدہ جرمانہ' }
    },
    settlements: {
      full_pay: {
        label: 'مکمل اصل ٹیکس ابھی ادا کریں',
        sub: '31 دسمبر 2026 سے پہلے سداد (SADAD) کے ذریعے مکمل ادائیگی'
      },
      installment_plan: {
        label: 'زاتکا قسطوں (Installment) کے لیے درخواست دیں',
        sub: '31 دسمبر 2026 سے پہلے پورٹل پر منظور شدہ قسط پلان حاصل کریں'
      },
      unsettled: {
        label: 'ابھی ریٹرن یا اصل رقم جمع نہیں کروا سکتے',
        sub: 'آخری تاریخ تک ریٹرن نامکمل یا ادائیگی التوا میں'
      }
    }
  }
};

export const ZatcaWaiverInteractiveHub: React.FC = () => {
  const { i18n } = useTranslation();
  const lang: 'en' | 'ar' | 'ur' = i18n.language === 'ar' ? 'ar' : i18n.language === 'ur' ? 'ur' : 'en';
  const isRTL = lang === 'ar' || lang === 'ur';
  const c = COPY[lang];

  const [field, setField] = useState<JurisdictionField>('vat');
  const [dueDate, setDueDate] = useState<DueDateWindow>('pre_cutoff');
  const [violation, setViolation] = useState<ViolationType>('late_payment');
  const [settlement, setSettlement] = useState<SettlementStatus>('full_pay');
  const [principalSar, setPrincipalSar] = useState<number>(50000);
  const [monthsDelayed, setMonthsDelayed] = useState<number>(4);

  const evaluation = useMemo(() => {
    const isCoveredTaxLaw =
      field === 'vat' || field === 'cit' || field === 'wht' || field === 'excise' || field === 'rett';

    // Estimate statutory penalty exposure based on selected ZATCA field & violation
    let estimatedPenalty = 0;
    if (violation === 'late_reg') {
      estimatedPenalty = field === 'vat' ? 10000 : field === 'cit' ? 10000 : 5000;
    } else if (violation === 'late_filing') {
      if (field === 'vat' || field === 'excise') {
        const pct = monthsDelayed >= 3 ? 0.25 : monthsDelayed === 2 ? 0.15 : 0.05;
        estimatedPenalty = Math.round(principalSar * pct);
      } else if (field === 'cit' || field === 'wht') {
        const pct = monthsDelayed >= 6 ? 0.25 : monthsDelayed >= 3 ? 0.15 : 0.05;
        estimatedPenalty = Math.round(principalSar * pct);
      } else if (field === 'rett') {
        estimatedPenalty = Math.round(principalSar * 0.05);
      }
    } else if (violation === 'late_payment') {
      if (field === 'vat' || field === 'excise') {
        estimatedPenalty = Math.round(principalSar * 0.05 * Math.min(monthsDelayed, 12));
      } else if (field === 'cit' || field === 'wht') {
        estimatedPenalty = Math.round(principalSar * 0.01 * Math.min(monthsDelayed, 24));
      } else if (field === 'rett') {
        estimatedPenalty = Math.round(principalSar * 0.02 * Math.min(monthsDelayed, 12));
      }
    } else if (violation === 'vat_correction') {
      estimatedPenalty = Math.round(principalSar * 0.5);
    } else if (violation === 'field_art45') {
      estimatedPenalty = 5000;
    } else if (violation === 'evasion') {
      estimatedPenalty = Math.round(principalSar * 1.5);
    }

    // Verdict logic strictly aligned with ZATCA Ministerial Extension rules
    let status: 'eligible' | 'conditional' | 'excluded' = 'eligible';
    let reasons: string[] = [];

    if (field === 'customs') {
      status = 'excluded';
      reasons =
        lang === 'ar'
          ? [
              'الرسوم والغرامات الجمركية تخضع لنظام الجمارك الموحد ولا تشملها مبادرة إعفاء الغرامات الضريبية.',
              'يمكنك التقدم بتظلم جمركي مستقل أو طلب تسوية عبر منصة فسح وبوابة زاتكا الجمركية.'
            ]
          : lang === 'ur'
          ? [
              'کسٹمز ڈیوٹی اور جرمانے یونیفائیڈ کسٹمز قانون کے تحت آتے ہیں اور 31 دسمبر 2026 کی ڈومیسٹک ٹیکس ایمنسٹی میں شامل نہیں ہیں۔',
              'کسٹمز معاملات کے لیے فسح (FASAH) یا زاتکا کسٹمز اپیل پورٹل کے ذریعے علیحدہ درخواست دائر کی جاتی ہے۔'
            ]
          : [
              'Customs duties and smuggling/tariff fines fall under the GCC Unified Customs Law and are outside the domestic tax fine exemption initiative.',
              'Customs disputes or duty reconciliations must be pursued separately via FASAH and ZATCA Customs appeal channels.'
            ];
    } else if (field === 'einvoicing_art45' || violation === 'field_art45') {
      status = 'excluded';
      reasons =
        lang === 'ar'
          ? [
              'غرامات المادة (45) من نظام ضريبة القيمة المضافة ومخالفات الرقابة الميدانية للفوترة الإلكترونية مستثناة صراحةً من الإعفاء.',
              'عالج المخالفة التقنية فوراً وتأكد من جاهزية الربط للمرحلة الثانية (بما فيها الموجة 25 في فبراير 2027) لتجنب غرامات متكررة.'
            ]
          : lang === 'ur'
          ? [
              'VAT قانون کے آرٹیکل 45 اور ای-انوائسنگ (فاتورہ) فیلڈ انسپیکشن کے جرمانے زاتکا کی معافی سے واضح طور پر مستثنیٰ ہیں۔',
              'فوراً اپنے سسٹم کو فاتورہ فیز 2 (بشمول فروری 2027 کی ویو 25) سے ہم آہنگ کریں تاکہ مزید فیلڈ جرمانوں سے بچا جا سکے۔'
            ]
          : [
              'Article (45) VAT penalties and Fatoora E-Invoicing field inspection fines are explicitly excluded from the Dec 31, 2026 cancellation initiative.',
              'Remediate your POS/ERP XML integration immediately ahead of Wave 25 (Feb 1, 2027) to prevent recurring penalties.'
            ];
    } else if (violation === 'evasion' || violation === 'already_paid') {
      status = 'excluded';
      reasons =
        lang === 'ar'
          ? [
              violation === 'evasion'
                ? 'غرامات التهرب الضريبي مستبعدة نهائياً من مبادرة الإعفاء ولا تسقط بسداد الأصل.'
                : 'الغرامات التي تم سدادها قبل بدء المبادرة غير قابلة للاسترداد أو المقاصة.'
            ]
          : lang === 'ur'
          ? [
              violation === 'evasion'
                ? 'ٹیکس چوری (Tax Evasion) ثابت ہونے کے جرمانے ایمنسٹی سے مکمل طور پر مستثنیٰ ہیں۔'
                : 'جو جرمانے پہلے ہی ادا کیے جا چکے ہیں وہ ریفنڈ یا واپس نہیں کیے جا سکتے۔'
            ]
          : [
              violation === 'evasion'
                ? 'Proven tax evasion penalties (1x–3x tax due) are strictly excluded from ZATCA’s Cancellation of Fines Initiative.'
                : 'Financial penalties already settled prior to the initiative effective date are non-refundable and cannot be credited.'
            ];
    } else if (dueDate === 'post_cutoff') {
      status = 'excluded';
      reasons =
        lang === 'ar'
          ? [
              'الشرط الزمني الحاسم: تغطي المبادرة فقط الإقرارات المستحقة في أو قبل 30 يونيو 2026م.',
              'الالتزامات المستحقة من 1 يوليو 2026 وما بعدها (الربع الثالث والرابع 2026) تخضع للغرامات النظامية الكاملة.'
            ]
          : lang === 'ur'
          ? [
              'اہم تاریخ کی حد: یہ معافی صرف ان ریٹرنز پر لاگو ہوتی ہے جن کی آخری تاریخ 30 جون 2026 یا اس سے پہلے تھی۔',
              'یکم جولائی 2026 یا اس کے بعد واجب الادا ٹیکس ریٹرنز پر مکمل قانونی جرمانہ لاگو ہوگا۔'
            ]
          : [
              'Hard Cutoff Rule: The extension strictly covers tax returns and obligations due on or before June 30, 2026.',
              'Periods due on or after July 1, 2026 (Q3/Q4 2026) accrue full statutory penalties and must be filed/paid normally.'
            ];
    } else if (field === 'zakat') {
      status = 'conditional';
      reasons =
        lang === 'ar'
          ? [
              'الزكاة الشرعية تُدار وفق لائحة جباية الزكاة المنفصلة عن الأنظمة الضريبية الخمسة (القيمة المضافة، الدخل، الاستقطاع، الانتقائية، التصرفات العقارية).',
              'إذا كانت منشأتك مختلطة أو عليها إقرارات ضريبية مساندة (مثل القيمة المضافة أو الاستقطاع قبل 30 يونيو 2026)، فاستخدم المبادرة لتصفير غرامات الضرائب قبل 31 ديسمبر 2026.'
            ]
          : lang === 'ur'
          ? [
              'زکوٰۃ ایک الگ شرعی و قانونی نظام کے تحت آتی ہے، جبکہ جرمانہ معافی بنیادی طور پر پانچ ٹیکس قوانین (VAT، CIT، WHT، ایکسائز، RETT) کا احاطہ کرتی ہے۔',
              'اگر آپ کی کمپنی پر زکوٰۃ کے ساتھ VAT یا ودہولڈنگ ٹیکس کی ذمہ داریاں بھی ہیں (30 جون 2026 سے پہلے کی)، تو 31 دسمبر 2026 تک ان کے جرمانے معاف کروائے جا سکتے ہیں۔'
            ]
          : [
              'Zakat (2.5% base) operates under the separate Zakat Implementing Regulations rather than the 5 commercial tax laws covered directly by the amnesty resolution.',
              'However, Saudi/GCC Zakat-paying entities that also hold VAT, WHT, or RETT penalties (due on/before June 30, 2026) qualify 100% for exemption on those tax penalties by Dec 31, 2026.'
            ];
    } else if (settlement === 'unsettled') {
      status = 'conditional';
      reasons =
        lang === 'ar'
          ? [
              'نوع الضريبة والفترة الزمنية مؤهلان، لكن الإعفاء لا يُفعّل إلا بعد رفع جميع الإقرارات المتأخرة وسداد أصل الضريبة أو تقديم طلب تقسيط قبل 31 ديسمبر 2026.',
              'إذا تعذر السداد الفوري، قدّم طلب خطة تقسيط عبر بوابة زاتكا قبل نهاية 31 ديسمبر 2026 لحماية الإعفاء.'
            ]
          : lang === 'ur'
          ? [
              'آپ کا ٹیکس اور تاریخ معافی کے لیے اہل ہیں، لیکن جرمانہ تبھی معاف ہوگا جب تمام التوا شدہ ریٹرنز جمع کرا کے اصل رقم ادا کی جائے یا 31 دسمبر 2026 سے پہلے قسط کی درخواست دی جائے۔',
              'اگر مکمل رقم فوری ادا نہیں کر سکتے تو 31 دسمبر 2026 سے پہلے زاتکا پورٹل پر قسط پلان (Installment Plan) کے لیے اپلائی کریں۔'
            ]
          : [
              'Your tax category and pre-June 30, 2026 period qualify, but exemption will NOT trigger unless all unfiled returns are submitted AND principal tax is paid or placed on an approved installment plan by Dec 31, 2026.',
              'Submit an installment request on the ZATCA portal before midnight December 31, 2026 if immediate cash payment is restricted.'
            ];
    } else if (isCoveredTaxLaw) {
      status = 'eligible';
      reasons =
        lang === 'ar'
          ? [
              settlement === 'installment_plan'
                ? 'مؤهل بنسبة 100%: قدّم كافة الإقرارات المستحقة حتى 30 يونيو 2026 واطلب خطة تقسيط عبر بوابة زاتكا قبل 31 ديسمبر 2026 والتزم بسداد الأقساط في مواعيدها.'
                : 'مؤهل بنسبة 100%: ارفع كافة الإقرارات المتأخرة المستحقة حتى 30 يونيو 2026 وسدد أصل الضريبة عبر سداد قبل 31 ديسمبر 2026 لتسقط الغرامات آلياً.',
              'تحقق من لوحة المدفوعات في حسابك لدى زاتكا للتأكد من إزالة رصيد الغرامات بعد السداد.'
            ]
          : lang === 'ur'
          ? [
              settlement === 'installment_plan'
                ? '100% اہل: 30 جون 2026 تک کے تمام بقایا ریٹرنز جمع کرائیں اور 31 دسمبر 2026 سے پہلے زاتکا پورٹل پر منظور شدہ قسط پلان کی تمام قسطیں وقت پر ادا کریں۔'
                : '100% اہل: 30 جون 2026 تک کے تمام التوا شدہ ریٹرنز جمع کرائیں اور 31 دسمبر 2026 سے پہلے اصل ٹیکس سداد (SADAD) کے ذریعے ادا کریں تاکہ جرمانہ معاف ہو جائے۔',
              'ادائیگی کے بعد زاتکا پورٹل ڈیش بورڈ پر چیک کریں کہ جرمانے کا بیلنس صفر ہو گیا ہے۔'
            ]
          : [
              settlement === 'installment_plan'
                ? '100% Eligible: File all returns due on/before June 30, 2026, submit an installment plan application on the ZATCA portal before Dec 31, 2026, and pay every installment strictly on time.'
                : '100% Eligible: File all outstanding returns due on/before June 30, 2026 and settle 100% of principal tax via SADAD on or before Dec 31, 2026 for full penalty cancellation.',
              'Verify on your ZATCA financial dashboard that waived penalties are cleared once principal or installment approval posts.'
            ];
    }

    return {
      status,
      reasons,
      waivableAmount: status === 'eligible' ? estimatedPenalty : 0,
      potentialPenalty: estimatedPenalty
    };
  }, [field, dueDate, violation, settlement, principalSar, monthsDelayed, lang]);

  const handleReset = () => {
    setField('vat');
    setDueDate('pre_cutoff');
    setViolation('late_payment');
    setSettlement('full_pay');
    setPrincipalSar(50000);
    setMonthsDelayed(4);
  };

  return (
    <section
      dir={isRTL ? 'rtl' : 'ltr'}
      className="rounded-[2rem] bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#0f172a] text-white p-6 md:p-10 shadow-2xl border border-emerald-500/30"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-white/15">
        <div>
          <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary border border-secondary/40 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3">
            <ShieldCheck size={14} />
            {c.badge}
          </span>
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-snug">
            {c.title}
          </h3>
          <p className="text-emerald-100/80 text-sm md:text-base mt-2 max-w-3xl leading-relaxed">
            {c.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 self-start bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0"
        >
          <RotateCcw size={14} />
          {c.resetBtn}
        </button>
      </div>

      {/* Step 1: All ZATCA Jurisdictions */}
      <div className="mt-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
          <Landmark size={15} />
          <span>{c.step1Title}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(Object.keys(c.fields) as JurisdictionField[]).map((key) => {
            const active = field === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setField(key)}
                className={`text-start p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-secondary text-primary border-secondary shadow-lg font-bold'
                    : 'bg-white/5 hover:bg-white/10 text-white border-white/15'
                }`}
              >
                <div className="text-xs font-bold leading-snug">{c.fields[key].label}</div>
                <div
                  className={`text-[10px] mt-1 font-semibold uppercase tracking-wider ${
                    active ? 'text-primary/80' : 'text-emerald-200/70'
                  }`}
                >
                  {c.fields[key].tag}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Steps 2, 3, 4 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-7">
        {/* Step 2 */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
            <CalendarClock size={15} />
            <span>{c.step2Title}</span>
          </div>
          <div className="space-y-2.5">
            {(Object.keys(c.dates) as DueDateWindow[]).map((key) => {
              const active = dueDate === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDueDate(key)}
                  className={`w-full text-start p-3 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-primary border-white shadow'
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                  }`}
                >
                  <div className="text-xs font-bold">{c.dates[key].label}</div>
                  <div className={`text-[11px] mt-1 ${active ? 'text-gray-600' : 'text-emerald-100/70'}`}>
                    {c.dates[key].sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
            <FileWarning size={15} />
            <span>{c.step3Title}</span>
          </div>
          <div className="space-y-2">
            {(Object.keys(c.violations) as ViolationType[]).map((key) => {
              const active = violation === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setViolation(key)}
                  className={`w-full text-start px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-primary border-white font-bold shadow'
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                  }`}
                >
                  {c.violations[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
              <Wallet size={15} />
              <span>{c.step4Title}</span>
            </div>
            <div className="space-y-2.5">
              {(Object.keys(c.settlements) as SettlementStatus[]).map((key) => {
                const active = settlement === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSettlement(key)}
                    className={`w-full text-start p-3 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-primary border-white shadow'
                        : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                    }`}
                  >
                    <div className="text-xs font-bold">{c.settlements[key].label}</div>
                    <div className={`text-[11px] mt-1 ${active ? 'text-gray-600' : 'text-emerald-100/70'}`}>
                      {c.settlements[key].sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mini Fine Estimator */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-200 mb-2">
              <Calculator size={13} />
              <span>{c.calcTitle}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="text-[10px] text-emerald-100/70 block mb-1">{c.principalLabel}</span>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={principalSar}
                  onChange={(e) => setPrincipalSar(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg bg-black/30 border border-white/20 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-secondary"
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-emerald-100/70 block mb-1">{c.monthsLabel}</span>
                <input
                  type="number"
                  min={1}
                  max={36}
                  value={monthsDelayed}
                  onChange={(e) => setMonthsDelayed(Math.max(1, Math.min(36, Number(e.target.value) || 1)))}
                  className="w-full rounded-lg bg-black/30 border border-white/20 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-secondary"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Live Verdict Card */}
      <div
        className={`mt-7 rounded-2xl p-5 md:p-6 border ${
          evaluation.status === 'eligible'
            ? 'bg-emerald-950/80 border-emerald-400/50'
            : evaluation.status === 'conditional'
            ? 'bg-amber-950/70 border-amber-400/50'
            : 'bg-rose-950/70 border-rose-400/50'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            {evaluation.status === 'eligible' ? (
              <CheckCircle2 className="text-emerald-400 shrink-0" size={28} />
            ) : evaluation.status === 'conditional' ? (
              <AlertTriangle className="text-amber-400 shrink-0" size={28} />
            ) : (
              <XCircle className="text-rose-400 shrink-0" size={28} />
            )}
            <div>
              <div className="text-base md:text-lg font-bold text-white">
                {evaluation.status === 'eligible'
                  ? c.verdictEligible
                  : evaluation.status === 'conditional'
                  ? c.verdictConditional
                  : c.verdictExcluded}
              </div>
              <div className="text-xs text-white/75 mt-0.5">{c.deadlineNote}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <div className="bg-black/30 rounded-xl px-4 py-2 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-emerald-200/80">{c.waivableLabel}</div>
              <div className="text-lg font-bold text-secondary">
                SAR {evaluation.waivableAmount.toLocaleString()}
              </div>
            </div>
            <div className="bg-black/30 rounded-xl px-4 py-2 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-emerald-200/80">
                {c.principalPayableLabel}
              </div>
              <div className="text-lg font-bold text-white">SAR {principalSar.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
              {c.actionPlanTitle}
            </div>
            <ul className="space-y-1.5 text-xs md:text-sm text-white/90">
              {evaluation.reasons.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Building2 size={14} className="text-secondary mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/consultancy"
            className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-amber-400 text-primary font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all shrink-0 shadow-lg"
          >
            <span>{c.ctaText}</span>
            <ArrowRight size={15} className="rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
};
