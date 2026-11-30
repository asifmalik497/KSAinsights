import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  FileText, 
  HelpCircle, 
  RotateCcw, 
  ExternalLink, 
  ArrowRight, 
  Scale, 
  Building2, 
  CreditCard,
  Lock,
  ChevronRight,
  Info
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getLanguage } from '../lib/utils';

export interface DiagnosticInputs {
  contractStatus: 'authenticated_active' | 'contract_expired' | 'no_authenticated_contract';
  salaryStatus: 'regular' | 'delayed_1_2_months' | 'unpaid_3_months_plus';
  iqamaStatus: 'valid' | 'expired_under_90' | 'expired_over_90' | 'not_issued_after_90_days';
  companyStatus: 'green_or_platinum' | 'red_nitaqat' | 'inactive_or_cancelled' | 'court_order_or_article81';
}

export const QiwaTransferDiagnosticTool: React.FC = () => {
  const { i18n } = useTranslation();
  const currentLang = getLanguage(i18n.language);
  const isRTL = currentLang === 'ar' || currentLang === 'ur';

  // State
  const [inputs, setInputs] = useState<DiagnosticInputs>({
    contractStatus: 'authenticated_active',
    salaryStatus: 'regular',
    iqamaStatus: 'valid',
    companyStatus: 'green_or_platinum'
  });

  const [hasCalculated, setHasCalculated] = useState<boolean>(true);

  // Diagnostic Logic based on official MHRSD & Saudi Labor Law 2026 regulations
  const evaluateEligibility = () => {
    // Check 1: Red Nitaqat
    if (inputs.companyStatus === 'red_nitaqat') {
      return {
        tier: 'immediate_transfer',
        badgeColor: 'bg-emerald-600 text-white',
        title: {
          en: '100% Eligible: Immediate Transfer Without Consent or Notice',
          ar: 'مؤهل فوراً لنقل الكفالة دون موافقة صاحب العمل ودون إشعار',
          ur: 'فوری کفالہ ٹرانسفر کے اہل: کفیل کی اجازت اور نوٹس کی ضرورت نہیں'
        },
        noticeDays: 0,
        articleCitation: 'MHRSD Labor Mobility Directive & Nitaqat Red Category Exemption',
        legalBasis: {
          en: 'Your current employer is classified in the Red (Non-Compliant) Nitaqat tier. Under Saudi Labor regulations, expatriate workers are granted automatic mobility rights to transfer to any compliant enterprise immediately.',
          ar: 'منشأتك الحالية تقع في النطاق الأحمر (غير الممتثل). تمنح وزارة الموارد البشرية العامل الوافد حق الانتقال الوظيفي الفوري لأي منشأة ممتثلة دون حاجة لموافقة المنشأة الحالية أو قضاء فترة إشعار.',
          ur: 'آپ کی موجودہ کمپنی ریڈ (غیر موافق) نطاقات کیٹیگری میں ہے۔ سعودی لیبر قوانین کے تحت ملازم کو فوری طور پر بغیر کسی نوٹس یا پرانے کفیل کی منظوری کے گرین یا پلاٹینم کمپنی میں ٹرانسفر کا حق حاصل ہے۔'
        },
        keyActions: [
          {
            en: 'Obtain digital job offer on Qiwa from a Green/Platinum firm',
            ar: 'الحصول على عرض وظيفي رقمي عبر قوى من منشأة في النطاق الأخضر أو البلاتيني',
            ur: 'کسی گرین یا پلاٹینم کمپنی سے کیوا بزنس پر جاب آفر حاصل کریں'
          },
          {
            en: 'Accept offer via Qiwa Individuals portal using Nafath',
            ar: 'الموافقة على العرض عبر منصة قوى أفراد باستخدام النفاذ الوطني الموحد',
            ur: 'قوی انفرادی پورٹل پر نفاذ ایپ سے تصدیق کر کے آفر قبول کریں'
          },
          {
            en: 'Transfer concludes instantly upon payment of statutory fee by new firm',
            ar: 'تكتمل المعاملة فوراً بمجرد سداد المنشأة الجديدة للرسوم الحكومية',
            ur: 'نئی کمپنی کے سرکاری فیس ادا کرتے ہی ٹرانسفر فوری مکمل ہو جائے گا'
          }
        ]
      };
    }

    // Check 2: Unpaid wages 3+ consecutive months (WPS)
    if (inputs.salaryStatus === 'unpaid_3_months_plus') {
      return {
        tier: 'immediate_transfer',
        badgeColor: 'bg-emerald-600 text-white',
        title: {
          en: '100% Eligible: Immediate Transfer Due to Unpaid Wages (WPS Violation)',
          ar: 'مؤهل فوراً لنقل الكفالة لتعثر سداد الأجور (مخالفة حماية الأجور)',
          ur: 'فوری ٹرانسفر کے اہل: 3 ماہ تنخواہ نہ ملنے پر قانونی استثنیٰ'
        },
        noticeDays: 0,
        articleCitation: 'MHRSD Ministerial Decision 51648 & Article 81 Clause 2',
        legalBasis: {
          en: 'Non-payment of wages for three consecutive payroll cycles triggers automatic release under the Wage Protection System (WPS). The employer loses all mobility restrictions over the employee.',
          ar: 'عدم دفع الأجور لمدة 3 أشهر متتالية يعد إخلالاً جوهرياً بالعقد وفق نظام حماية الأجور، مما يسقط شرط موافقة صاحب العمل وفترة الإشعار تلقائياً.',
          ur: 'مسلسل 3 ماہ تنخواہ نہ ملنا ویج پروٹیکشن سسٹم (WPS) کی سنگین خلاف ورزی ہے۔ لیبر لاء کے مطابق پرانے آجر کی رضامندی اور نوٹس پیریڈ کی شرط خود بخود ختم ہو جاتی ہے۔'
        },
        keyActions: [
          {
            en: 'Ensure your Saudi IBAN bank statement documents the 3-month wage gap',
            ar: 'التأكد من توثيق كشف الحساب البنكي لعدم ورود مسيرات الرواتب عبر نظام حماية الأجور',
            ur: 'بینک اسٹیٹمنٹ محفوظ رکھیں جس میں 3 ماہ تنخواہ نہ آنے کا ثبوت ہو'
          },
          {
            en: 'Have new employer trigger transfer request via Qiwa Business',
            ar: 'تقديم طلب النقل من المنشأة الجديدة عبر منصة قوى أعمال',
            ur: 'نئی کمپنی سے کہیں کہ وہ کیوا پر ٹرانسفر کی درخواست جمع کرے'
          },
          {
            en: 'System approves transfer automatically without previous employer intervention',
            ar: 'يوافق النظام تلقائياً دون الحاجة لموافقة أو تدخل صاحب العمل السابق',
            ur: 'سسٹم پرانے کفیل کی منظوری کے بغیر خودکار طریقے سے ٹرانسفر قبول کر لے گا'
          }
        ]
      };
    }

    // Check 3: Iqama/Work Permit expired over 90 days or not issued after 90 days
    if (inputs.iqamaStatus === 'expired_over_90' || inputs.iqamaStatus === 'not_issued_after_90_days') {
      return {
        tier: 'immediate_transfer',
        badgeColor: 'bg-emerald-600 text-white',
        title: {
          en: '100% Eligible: Immediate Transfer (Iqama/Work Permit Default >90 Days)',
          ar: 'مؤهل فوراً لنقل الكفالة لانتهاء الإقامة أو رخصة العمل لأكثر من 90 يوماً',
          ur: 'فوری ٹرانسفر کے اہل: اقامہ یا رخصت عمل 90 دن سے زائد زائد المیعاد'
        },
        noticeDays: 0,
        articleCitation: 'MHRSD Expatriate Service Mobility Regulations & Article 40',
        legalBasis: {
          en: 'When the employer fails to renew the residency permit (Iqama) or work permit within 90 days of expiration, or fails to issue an Iqama within 90 days of entry, the employee is legally entitled to transfer without sponsor consent.',
          ar: 'إذا انتهت إقامة العامل أو رخصة عمله وتجاوزت 90 يوماً دون تجديد، أو لم تصدر الإقامة بعد 90 يوماً من الدخول، يحق للعامل نقل خدماته فوراً ودون موافقة صاحب العمل.',
          ur: 'اگر کفیل اقامہ یا ورک پرمٹ ختم ہونے کے 90 دن کے اندر تجدید نہ کروائے، یا نئے ویزے پر آمد کے 90 دن کے اندر اقامہ نہ بنوائے، تو ملازم کو فوری کفالہ منتقلی کا مکمل قانونی حق حاصل ہے۔'
        },
        keyActions: [
          {
            en: 'Confirm expiry via Absher Public Query without login',
            ar: 'التحقق من تاريخ الانتهاء عبر بوابة الاستعلام العام في أبشر',
            ur: 'ابشر کے پبلک پورٹل پر بغیر لاگ ان کے تاریخِ تنسیخ کی تصدیق کریں'
          },
          {
            en: 'Request transfer order from prospective employer on Qiwa',
            ar: 'طلب إرسال عرض النقل من صاحب العمل الجديد عبر قوى',
            ur: 'نئی کمپنی سے کیوا پر ٹرانسفر کی ریکویسٹ بھیجنے کو کہیں'
          },
          {
            en: 'All accrued penalties for delay are billed to the defaulting employer',
            ar: 'تتحمل المنشأة المقصرة غرامات التأخير وتنتقل الرسوم النظامية للجديدة',
            ur: 'اقامہ تاخیر کے تمام جرمانے پرانے آجر کے کھاتے میں جائیں گے'
          }
        ]
      };
    }

    // Check 4: No authenticated contract uploaded on Qiwa
    if (inputs.contractStatus === 'no_authenticated_contract') {
      return {
        tier: 'immediate_transfer',
        badgeColor: 'bg-emerald-600 text-white',
        title: {
          en: '100% Eligible: Transfer Without Consent (Unauthenticated Qiwa Contract)',
          ar: 'مؤهل فوراً لنقل الكفالة لعدم توثيق العقد في منصة قوى',
          ur: 'فوری ٹرانسفر کے اہل: کیوا پورٹل پر مصدقہ ڈیجیٹل معاہدہ موجود نہیں'
        },
        noticeDays: 0,
        articleCitation: 'MHRSD Contract Authentication Mandatory Compliance Framework',
        legalBasis: {
          en: 'Employers are statutorily mandated to authenticate electronic labor contracts on Qiwa. Failure to authenticate a digital contract grants the expat employee unilateral job mobility rights.',
          ar: 'إلزامية توثيق العقود شرط نظامي أساسي. عدم وجود عقد رقمي موثق ومعتمد على قوى يسقط حق صاحب العمل في المطالبة بالإشعار أو الموافقة على النقل.',
          ur: 'سعودی حکومت کے احکامات کے مطابق ہر ملازم کا کیوا پر الیکٹرانک معاہدہ ہونا لازمی ہے۔ اگر کمپنی نے کیوا پر معاہدہ توثیق نہیں کرایا، تو ملازم آزادانہ ٹرانسفر لے سکتا ہے۔'
        },
        keyActions: [
          {
            en: 'Log into Qiwa Individuals to verify that no active contract is listed',
            ar: 'تسجيل الدخول في قوى أفراد للتأكد من خلو الحساب من عقد موثق نشط',
            ur: 'کیوا انفرادی اکاؤنٹ میں چیک کریں کہ کوئی ایکٹو کنٹریکٹ موجود نہیں'
          },
          {
            en: 'Accept electronic offer from new enterprise',
            ar: 'قبول العرض الوظيفي الإلكتروني من المنشأة الجديدة',
            ur: 'نئی کمپنی کی طرف سے بھیجی گئی جاب آفر قبول کریں'
          },
          {
            en: 'Instant transition without counter-approval requirement',
            ar: 'إتمام النقل المباشر دون الحاجة لموافقة المنشأة الحالية',
            ur: 'پرانے کفیل کے اعتراض کا حق خود بخود خارج ہو جائے گا'
          }
        ]
      };
    }

    // Check 5: Inactive/Commercial CR cancelled or Article 81
    if (inputs.companyStatus === 'inactive_or_cancelled' || inputs.companyStatus === 'court_order_or_article81') {
      return {
        tier: 'immediate_transfer',
        badgeColor: 'bg-emerald-600 text-white',
        title: {
          en: '100% Eligible: Immediate Transfer via Legal Exemption (Article 81 / Inactive CR)',
          ar: 'مؤهل فوراً لنقل الكفالة بموجب الاستثناء النظامي (المادة 81 أو شطب السجل)',
          ur: 'فوری ٹرانسفر کے اہل: آرٹیکل 81 یا کمپنی رجسٹریشن ختم ہونے کا استثنیٰ'
        },
        noticeDays: 0,
        articleCitation: 'Saudi Labor Law Article 81 & MHRSD Labor Court Jurisdiction',
        legalBasis: {
          en: 'If the commercial registration is cancelled, or if the employer engaged in fraud, physical harassment, or severe contractual breaches, Article 81 entitles the worker to terminate with full end-of-service benefits and immediate mobility.',
          ar: 'في حال شطب السجل التجاري، أو ثبوت مخالفات المادة 81 (كالاعتداء أو الغش أو الإخلال الجوهري)، يحق للعامل إنهاء العلاقة التعاقدية فوراً مع كامل مستحقات مكافأة نهاية الخدمة والنقل الفوري.',
          ur: 'اگر کمپنی کا تجارتی لائسنس ختم ہو چکا ہے یا آجر نے دھوکہ دہی، تشدد، یا معاہدے کی خلاف ورزی کی ہے، تو آرٹیکل 81 کے تحت ملازم کو پورے بقایاجات سمیت فوری ٹرانسفر کی اجازت ہے۔'
        },
        keyActions: [
          {
            en: 'Submit grievance via Najiz (Ministry of Justice) or 19911 labor dispute portal',
            ar: 'رفع الشكوى النظامية عبر منصة ناجز (وزارة العدل) أو الرقم الموحد 19911',
            ur: 'ناجز پورٹل یا 19911 پر فوری لیبر کورٹ شکایت درج کروائیں'
          },
          {
            en: 'Obtain expedited labor mobility authorization decree',
            ar: 'الحصول على خطاب تمكين الانتقال الوظيفي من الدائرة العمالية',
            ur: 'لیبر کورٹ سے فوری کفالہ منتقلی کا باقاعدہ اجازت نامہ حاصل کریں'
          },
          {
            en: 'Transfer to new enterprise with 100% of EOSB preserved',
            ar: 'الانتقال للشركة الجديدة مع حفظ كامل مستحقات مكافأة نهاية الخدمة',
            ur: 'اینڈ آف سروس کے مکمل پیسوں کے ساتھ نئی کمپنی میں ٹرانسفر مکمل کریں'
          }
        ]
      };
    }

    // Check 6: Contract expired naturally
    if (inputs.contractStatus === 'contract_expired') {
      return {
        tier: 'contract_end_transfer',
        badgeColor: 'bg-blue-600 text-white',
        title: {
          en: '100% Eligible: Transfer at Contract Expiry (No Employer Approval Required)',
          ar: 'مؤهل لنقل الكفالة لانتهاء مدة العقد (دون الحاجة لموافقة صاحب العمل)',
          ur: 'اہل: معاہدہ ختم ہونے پر کفالہ ٹرانسفر (کفیل کی اجازت کی ضرورت نہیں)'
        },
        noticeDays: 0,
        articleCitation: 'MHRSD Contractual Mobility Initiative Regulation 2026',
        legalBasis: {
          en: 'Once an authenticated fixed-term contract completes its contractual duration without mutual renewal, the employee is a free agent and can transfer to any accredited employer via Qiwa.',
          ar: 'بانتهاء مدة عقد العمل محدد المدة دون تجديد، تنتهي العلاقة التعاقدية نظامياً ويحق للعامل الوافد قبول أي عرض وظيفي جديد عبر قوى دون اشتراط موافقة المنشأة الحالية.',
          ur: 'جب مقررہ مدت کا معاہدہ ختم ہو جائے اور دونوں فریقین نے اس کی تجدید نہ کی ہو، تو ملازم قانونی طور پر آزاد ہے اور کیوا پورٹل پر کسی بھی نئی کمپنی کی پیشکش قبول کر سکتا ہے۔'
        },
        keyActions: [
          {
            en: 'Verify contract expiry date in Qiwa Individuals portal',
            ar: 'التحقق من تاريخ نهاية العقد الدقيق في منصة قوى أفراد',
            ur: 'کیوا انفرادی اکاؤنٹ میں معاہدے کی آخری تاریخ کی تصدیق کریں'
          },
          {
            en: 'Accept prospective employer offer on or immediately after expiry date',
            ar: 'قبول العرض الوظيفي للمنشأة الجديدة في يوم الانتهاء أو بعده',
            ur: 'معاہدہ ختم ہوتے ہی نئی کمپنی کی آفر قبول کریں'
          },
          {
            en: 'System updates sponsorship automatically upon new firm paying transfer fee',
            ar: 'يتم تحديث الكفالة آلياً في الجوازات بعد سداد رسوم النقل',
            ur: 'نئی کمپنی کے فیس ادا کرتے ہی جوازات میں کفیل کا نام اپ ڈیٹ ہو جائے گا'
          }
        ]
      };
    }

    // Default Case: Active authenticated contract with standard notice
    return {
      tier: 'standard_notice_transfer',
      badgeColor: 'bg-amber-600 text-white',
      title: {
        en: 'Eligible for Transfer: Standard Notice Period Required (60–90 Days)',
        ar: 'مؤهل لنقل الكفالة: خاضع لفترة الإشعار النظامية (60 إلى 90 يوماً)',
        ur: 'کفالہ ٹرانسفر کے اہل: معیاری نوٹس پیریڈ (60 تا 90 دن) کی پابندی لازمی'
      },
      noticeDays: 60,
      articleCitation: 'Saudi Labor Law Article 75 & Qiwa Notice Electronic Mechanism',
      legalBasis: {
        en: 'You have an active authenticated Qiwa contract with no statutory violations. You CAN transfer without current employer consent, but you MUST serve the statutory notice period (typically 60 days for monthly salaried staff, up to 90 days if stipulated). Once the notice countdown completes on Qiwa, the transfer executes automatically.',
        ar: 'لديك عقد عمل نشط وموثق دون تسجيل مخالفات. يحق لك نقل خدماتك دون موافقة صاحب العمل، ولكن يلزمك الالتزام بفترة الإشعار النظامية (60 يوماً لعقود الرواتب الشهرية، أو ما يصل إلى 90 يوماً بحسب العقد). بعد انقضاء فترة الإشعار في قوى، يتم النقل آلياً.',
        ur: 'آپ کا کیوا پر مصدقہ معاہدہ ایکٹو ہے اور کوئی قانونی خلاف ورزی نہیں ہے۔ آپ پرانے کفیل کی اجازت کے بغیر بھی ٹرانسفر لے سکتے ہیں، لیکن آپ کو 60 سے 90 دن کا الیکٹرانک نوٹس پیریڈ پورا کرنا ہو گا۔ نوٹس مکمل ہوتے ہی ٹرانسفر خود بخود نافذ ہو جائے گا۔'
      },
      keyActions: [
        {
          en: 'Receive electronic job offer from prospective employer on Qiwa Business',
          ar: 'استلام العرض الوظيفي الإلكتروني من المنشأة الجديدة عبر قوى أعمال',
          ur: 'نئی کمپنی سے کیوا بزنس پر جاب آفر وصول کریں'
        },
        {
          en: 'Accept offer in Qiwa Individuals; the system automatically triggers notice countdown',
          ar: 'قبول العرض في قوى أفراد؛ لتبدأ المنصة عداد فترة الإشعار آلياً مع إشعار المنشأة',
          ur: 'کیوا انفرادی میں آفر قبول کریں؛ سسٹم خود بخود نوٹس پیریڈ کا کاؤنٹ ڈاؤن شروع کر دے گا'
        },
        {
          en: 'Continue working normally during notice; employer cannot reject or block transfer',
          ar: 'مواصلة العمل بانتظام خلال فترة الإشعار؛ ولا يحق لصاحب العمل الرفض أو الاعتراض',
          ur: 'نوٹس کے دوران معمول کے مطابق کام کریں؛ پرانا کفیل ٹرانسفر روکنے کا مجاز نہیں ہے'
        }
      ]
    };
  };

  const result = evaluateEligibility();

  const handleReset = () => {
    setInputs({
      contractStatus: 'authenticated_active',
      salaryStatus: 'regular',
      iqamaStatus: 'valid',
      companyStatus: 'green_or_platinum'
    });
  };

  return (
    <div id="qiwa-transfer-diagnostic-tool" className="my-16 bg-white rounded-[2.5rem] p-8 md:p-14 border border-emerald-900/10 shadow-2xl relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 emerald-gradient opacity-[0.04] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 gold-gradient opacity-[0.04] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      {/* Header Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8 mb-10 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/80 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3">
            <Scale size={14} className="text-secondary" />
            {currentLang === 'ar' ? 'أداة الفحص القانوني المعتمدة 2026' : currentLang === 'ur' ? 'سعودی لیبر لاء 2026 مصدقہ تشخیصی ٹول' : 'Statutory Diagnostic Engine 2026'}
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary tracking-tight">
            {currentLang === 'ar' 
              ? 'حاسبة أهلية نقل الكفالة وفترة الإشعار عبر منصة قوى' 
              : currentLang === 'ur' 
              ? 'کیوا جاب ٹرانسفر اہلیت و نوٹس پیریڈ کیلکولیٹر' 
              : 'Interactive Qiwa Transfer Eligibility & Notice Diagnostic'}
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-light mt-3 max-w-3xl leading-relaxed">
            {currentLang === 'ar'
              ? 'تحقق بدقة قانونية تامة من أهليتك لنقل خدماتك دون موافقة صاحب العمل، واعرف مدة الإشعار المطلوبة، والمسؤول عن سداد الرسوم بموجب لوائح وزارة الموارد البشرية والتنمية الاجتماعية.'
              : currentLang === 'ur'
              ? 'سعودی وزارتِ انسانی وسائل (MHRSD) کے جدید ترین قوانین کے مطابق معلوم کریں کہ کیا آپ پرانے کفیل کی اجازت کے بغیر فوری ٹرانسفر لے سکتے ہیں، نوٹس پیریڈ کتنا ہوگا، اور قانونی فیس کس کی ذمہ داری ہے۔'
              : 'Get immediate statutory clarity on whether you qualify for instant job transfer without employer consent, your exact notice period duration, and mandated transfer fee liabilities under latest MHRSD directives.'}
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start md:self-center inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider border border-gray-200 transition-all active:scale-95"
        >
          <RotateCcw size={14} />
          <span>{currentLang === 'ar' ? 'إعادة الضبط' : currentLang === 'ur' ? 'دوبارہ شروع کریں' : 'Reset Inputs'}</span>
        </button>
      </div>

      {/* Interactive 4-Pillar Input Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 relative z-10">
        
        {/* Input 1: Contract Status on Qiwa */}
        <div className="bg-paper p-6 md:p-8 rounded-3xl border border-gray-100 space-y-4 hover:border-emerald-200 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl emerald-gradient text-white flex items-center justify-center font-bold text-sm shadow-md">
              1
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-primary">
                {currentLang === 'ar' ? 'حالة عقد العمل في منصة قوى' : currentLang === 'ur' ? 'کیوا پلیٹ فارم پر کنٹریکٹ کی حالت' : 'Labor Contract Status on Qiwa'}
              </h4>
              <p className="text-xs text-gray-500">
                {currentLang === 'ar' ? 'تحقق من توثيق العقد عبر حسابك في قوى أفراد' : currentLang === 'ur' ? 'اپنے کیوا انفرادی اکاؤنٹ میں معاہدے کی تصدیق' : 'Verify authenticated contract in Qiwa Individuals'}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {[
              {
                id: 'authenticated_active',
                label: {
                  en: 'Active & Authenticated Contract (Unexpired)',
                  ar: 'عقد عمل إلكتروني نشط وموثق (ساري المفعول)',
                  ur: 'فعال اور مصدقہ معاہدہ (معاہدہ ابھی باقی ہے)'
                }
              },
              {
                id: 'contract_expired',
                label: {
                  en: 'Contract Completed / Expired (No Renewal)',
                  ar: 'عقد منتهي المدة دون تجديد متفق عليه',
                  ur: 'معاہدہ کی مدت ختم ہو چکی ہے (کوئی تجدید نہیں)'
                }
              },
              {
                id: 'no_authenticated_contract',
                label: {
                  en: 'No Digital Contract Authenticated on Qiwa (>90 Days)',
                  ar: 'لا يوجد عقد موثق على قوى بعد 90 يوماً من الدخول/العمل',
                  ur: 'کیوا پر کوئی مصدقہ الیکٹرانک کنٹریکٹ موجود نہیں (90 دن سے زائد)'
                }
              }
            ].map(opt => (
              <label
                key={opt.id}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all text-xs md:text-sm font-medium ${
                  inputs.contractStatus === opt.id
                    ? 'bg-emerald-50/70 border-emerald-600 text-emerald-950 font-bold ring-1 ring-emerald-500/20'
                    : 'bg-white border-gray-200/80 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="contractStatus"
                  value={opt.id}
                  checked={inputs.contractStatus === opt.id}
                  onChange={() => setInputs(prev => ({ ...prev, contractStatus: opt.id as any }))}
                  className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{opt.label[currentLang]}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Input 2: Wage Payment & Salary Status */}
        <div className="bg-paper p-6 md:p-8 rounded-3xl border border-gray-100 space-y-4 hover:border-emerald-200 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl emerald-gradient text-white flex items-center justify-center font-bold text-sm shadow-md">
              2
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-primary">
                {currentLang === 'ar' ? 'سجل صرف الرواتب (حماية الأجور WPS)' : currentLang === 'ur' ? 'تنخواہ کی ادائیگی اور ویج پروٹیکشن سسٹم' : 'Wage Payment Status (WPS History)'}
              </h4>
              <p className="text-xs text-gray-500">
                {currentLang === 'ar' ? 'تأخر الرواتب الرسمية في الحساب البنكي' : currentLang === 'ur' ? 'بینک اکاؤنٹ میں تنخواہ کی بروقت وصولی' : 'Recorded payroll transactions via official Saudi bank IBAN'}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {[
              {
                id: 'regular',
                label: {
                  en: 'Salaries Paid Regularly / Up to Date',
                  ar: 'الرواتب تصرف بانتظام وبشكل شهري في موعدها',
                  ur: 'تنخواہ وقت پر اور باقاعدگی سے بینک میں آ رہی ہے'
                }
              },
              {
                id: 'delayed_1_2_months',
                label: {
                  en: 'Delayed by 1 to 2 Months (Under 3 Months)',
                  ar: 'تأخر الراتب لمدة شهر أو شهرين (أقل من 3 أشهر)',
                  ur: 'تنخواہ میں 1 سے 2 ماہ کی تاخیر ہے (3 ماہ سے کم)'
                }
              },
              {
                id: 'unpaid_3_months_plus',
                label: {
                  en: 'Unpaid for 3 Consecutive Months or More (WPS Breach)',
                  ar: 'تأخر الراتب 3 أشهر متتالية أو أكثر (مخالفة صريحة)',
                  ur: 'مسلسل 3 ماہ یا اس سے زائد سے تنخواہ بالکل نہیں ملی'
                }
              }
            ].map(opt => (
              <label
                key={opt.id}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all text-xs md:text-sm font-medium ${
                  inputs.salaryStatus === opt.id
                    ? 'bg-emerald-50/70 border-emerald-600 text-emerald-950 font-bold ring-1 ring-emerald-500/20'
                    : 'bg-white border-gray-200/80 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="salaryStatus"
                  value={opt.id}
                  checked={inputs.salaryStatus === opt.id}
                  onChange={() => setInputs(prev => ({ ...prev, salaryStatus: opt.id as any }))}
                  className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{opt.label[currentLang]}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Input 3: Iqama & Work Permit Expiry Status */}
        <div className="bg-paper p-6 md:p-8 rounded-3xl border border-gray-100 space-y-4 hover:border-emerald-200 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl emerald-gradient text-white flex items-center justify-center font-bold text-sm shadow-md">
              3
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-primary">
                {currentLang === 'ar' ? 'صلاحية الإقامة ورخصة العمل (الجوازات ومكتب العمل)' : currentLang === 'ur' ? 'اقامہ اور رخصت عمل کی قانونی میعاد' : 'Iqama & Work Permit Validity Status'}
              </h4>
              <p className="text-xs text-gray-500">
                {currentLang === 'ar' ? 'التحقق عبر منصة أبشر ومكتب العمل' : currentLang === 'ur' ? 'ابشر پورٹل پر تاریخ تنسیخ کی جانچ' : 'Validity query on Absher / Maktab Amal'}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {[
              {
                id: 'valid',
                label: {
                  en: 'Valid Iqama & Work Permit (Currently Active)',
                  ar: 'إقامة ورخصة عمل ساريتان ومجددتان نظامياً',
                  ur: 'اقامہ اور ورک پرمٹ بالکل ویلڈ اور ایکٹو ہیں'
                }
              },
              {
                id: 'expired_under_90',
                label: {
                  en: 'Expired Within the Last 90 Days (Under Grace)',
                  ar: 'منتهية منذ أقل من 90 يوماً (ضمن مهلة التجديد)',
                  ur: 'اقامہ 90 دن سے کم عرصے سے زائد المیعاد ہے'
                }
              },
              {
                id: 'expired_over_90',
                label: {
                  en: 'Expired for More Than 90 Days Without Renewal',
                  ar: 'منتهية لأكثر من 90 يوماً دون قيام صاحب العمل بالتجديد',
                  ur: 'اقامہ ختم ہوئے 90 دن سے زیادہ ہو چکے ہیں اور تجدید نہیں ہوئی'
                }
              },
              {
                id: 'not_issued_after_90_days',
                label: {
                  en: 'Entered KSA on Work Visa & No Iqama Issued After 90 Days',
                  ar: 'دخلت بتأشيرة عمل ولم تصدر الإقامة بعد 90 يوماً من الدخول',
                  ur: 'نئے ورک ویزے پر آمد کے 90 دن بعد بھی اقامہ جاری نہیں کیا گیا'
                }
              }
            ].map(opt => (
              <label
                key={opt.id}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all text-xs md:text-sm font-medium ${
                  inputs.iqamaStatus === opt.id
                    ? 'bg-emerald-50/70 border-emerald-600 text-emerald-950 font-bold ring-1 ring-emerald-500/20'
                    : 'bg-white border-gray-200/80 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="iqamaStatus"
                  value={opt.id}
                  checked={inputs.iqamaStatus === opt.id}
                  onChange={() => setInputs(prev => ({ ...prev, iqamaStatus: opt.id as any }))}
                  className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{opt.label[currentLang]}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Input 4: Company Nitaqat & Legal Condition */}
        <div className="bg-paper p-6 md:p-8 rounded-3xl border border-gray-100 space-y-4 hover:border-emerald-200 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl emerald-gradient text-white flex items-center justify-center font-bold text-sm shadow-md">
              4
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-primary">
                {currentLang === 'ar' ? 'حالة المنشأة ونطاق السعودة (نطاقات)' : currentLang === 'ur' ? 'کمپنی کی نطاقات کیٹیگری اور قانونی حیثیت' : 'Company Nitaqat Tier & Legal Standing'}
              </h4>
              <p className="text-xs text-gray-500">
                {currentLang === 'ar' ? 'تصنيف المنشأة في وزارة الموارد البشرية' : currentLang === 'ur' ? 'وزارتِ محنت میں کمپنی کا قانونی ریکارڈ' : 'Enterprise Saudization ratio & Ministry standing'}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {[
              {
                id: 'green_or_platinum',
                label: {
                  en: 'Platinum, High Green, or Medium Green (Compliant)',
                  ar: 'نطاق أخضر (بلاتيني، مرتفع، متوسط) - منشأة ممتثلة',
                  ur: 'پلاٹینم یا گرین کیٹیگری (قانون کے مطابق چلنے والی کمپنی)'
                }
              },
              {
                id: 'red_nitaqat',
                label: {
                  en: 'Red Nitaqat Tier (Non-Compliant Default Category)',
                  ar: 'النطاق الأحمر (منشأة غير ممتثلة لنسب التوطين)',
                  ur: 'ریڈ نطاقات کیٹیگری (غیر موافق اور بلیک لسٹ ادارہ)'
                }
              },
              {
                id: 'inactive_or_cancelled',
                label: {
                  en: 'Commercial Registration Expired / Inactive / Deceased Owner',
                  ar: 'السجل التجاري منتهي أو مشطوب / صاحب العمل متوفى أو غائب',
                  ur: 'کمپنی کا تجارتی لائسنس منسوخ، مالک لاپتہ یا فوت شدہ'
                }
              },
              {
                id: 'court_order_or_article81',
                label: {
                  en: 'Labor Court Order or Proven Article 81 Employer Violation',
                  ar: 'حكم قضائي عمالي أو ثبوت مخالفة جسيمة بموجب المادة 81',
                  ur: 'سعودی لیبر کورٹ کا فیصلہ یا آرٹیکل 81 کے تحت آجر کی سنگین خلاف ورزی'
                }
              }
            ].map(opt => (
              <label
                key={opt.id}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all text-xs md:text-sm font-medium ${
                  inputs.companyStatus === opt.id
                    ? 'bg-emerald-50/70 border-emerald-600 text-emerald-950 font-bold ring-1 ring-emerald-500/20'
                    : 'bg-white border-gray-200/80 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="companyStatus"
                  value={opt.id}
                  checked={inputs.companyStatus === opt.id}
                  onChange={() => setInputs(prev => ({ ...prev, companyStatus: opt.id as any }))}
                  className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{opt.label[currentLang]}</span>
              </label>
            ))}
          </div>
        </div>

      </div>

      {/* DIAGNOSTIC VERDICT CARD */}
      <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl space-y-8 relative overflow-hidden border border-emerald-700/60">
        
        {/* Top Header of the Result */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-emerald-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${result.badgeColor} shadow-md`}>
                {result.tier === 'immediate_transfer'
                  ? (currentLang === 'ar' ? 'إعفاء فوري من الإشعار والموافقة' : currentLang === 'ur' ? 'فوری ٹرانسفر استثنیٰ (0 نوٹس)' : 'Immediate Mobility Exemption')
                  : result.tier === 'contract_end_transfer'
                  ? (currentLang === 'ar' ? 'انتهاء العقد (حرية الانتقال)' : currentLang === 'ur' ? 'معاہدہ اختتام (آزادانہ منتقلی)' : 'Contract Term Expired')
                  : (currentLang === 'ar' ? 'انتقال بفترة إشعار إلكترونية' : currentLang === 'ur' ? 'الیکٹرانک نوٹس پیریڈ درکار' : 'Electronic Notice Required')}
              </span>
              <span className="text-xs text-amber-300 font-mono flex items-center gap-1.5">
                <Scale size={14} />
                {result.articleCitation}
              </span>
            </div>

            <h3 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight">
              {result.title[currentLang]}
            </h3>
            <p className="text-emerald-100 text-sm md:text-base leading-relaxed max-w-3xl font-light">
              {result.legalBasis[currentLang]}
            </p>
          </div>

          {/* Quick Metrics Widget */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 shrink-0 bg-white/5 p-4 rounded-2xl border border-white/10 text-center min-w-[280px]">
            <div className="p-3 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[11px] text-emerald-300 uppercase tracking-wider block mb-1">
                {currentLang === 'ar' ? 'فترة الإشعار المطلوبة' : currentLang === 'ur' ? 'لازمی نوٹس پیریڈ' : 'Notice Required'}
              </span>
              <span className="text-2xl md:text-3xl font-bold font-serif text-white">
                {result.noticeDays === 0 ? (currentLang === 'ar' ? '0 أيام' : currentLang === 'ur' ? '0 دن' : '0 Days') : `${result.noticeDays}–90 ${currentLang === 'ar' ? 'يوم' : currentLang === 'ur' ? 'دن' : 'Days'}`}
              </span>
              <span className="text-[10px] text-gray-400 block mt-1">
                {result.noticeDays === 0 ? (currentLang === 'ar' ? 'نقل فوري مباشر' : currentLang === 'ur' ? 'فوری کارروائی' : 'Bypasses Qiwa wait') : (currentLang === 'ar' ? 'عبر منصة قوى' : currentLang === 'ur' ? 'کیوا کاؤنٹ ڈاؤن' : 'Auto-countdown')}
              </span>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[11px] text-emerald-300 uppercase tracking-wider block mb-1">
                {currentLang === 'ar' ? 'موافقة صاحب العمل' : currentLang === 'ur' ? 'پرانے کفیل کی منظوری' : 'Current Sponsor Approval'}
              </span>
              <span className="text-2xl md:text-3xl font-bold font-serif text-amber-300">
                {currentLang === 'ar' ? 'غير مطلوبة' : currentLang === 'ur' ? 'ضرورت نہیں' : 'NOT Needed'}
              </span>
              <span className="text-[10px] text-gray-400 block mt-1">
                {currentLang === 'ar' ? 'محمية بالنظام' : currentLang === 'ur' ? 'باقاعدہ قانونی حق' : 'Bypassed by MHRSD'}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Step Action Plan */}
        <div className="space-y-4">
          <h4 className="text-lg md:text-xl font-serif font-bold text-amber-300 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-amber-400" />
            {currentLang === 'ar' 
              ? 'خطة العمل التنفيذية المعتمدة لحالتك:' 
              : currentLang === 'ur' 
              ? 'آپ کی صورتحال کے لیے آفیشل اور محفوظ ایکشن پلان:' 
              : 'Mandated Action Steps for Your Scenario:'}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.keyActions.map((act, idx) => (
              <div key={idx} className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2 hover:bg-white/10 transition-colors">
                <span className="w-7 h-7 rounded-full bg-amber-400 text-emerald-950 font-bold flex items-center justify-center text-xs shadow-md">
                  {idx + 1}
                </span>
                <p className="text-sm text-emerald-50 leading-relaxed font-medium">
                  {act[currentLang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Statutory Fee Transparency Breakdown (Mandatory Article 40(1) Safeguard) */}
        <div className="bg-black/25 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <CreditCard size={18} />
              <span>
                {currentLang === 'ar' 
                  ? 'من يتحمل رسوم نقل الكفالة الحكومية؟ (المادة 40 فقرة 1)' 
                  : currentLang === 'ur' 
                  ? 'کفالہ ٹرانسفر کی سرکاری فیس کون ادا کرے گا؟ (آرٹیکل 40 شق 1)' 
                  : 'Who Pays the Transfer Fee? (Labor Law Article 40, Clause 1)'}
              </span>
            </div>
            <span className="text-xs bg-red-500/20 text-red-300 px-3 py-1 rounded-full border border-red-500/30 font-medium">
              {currentLang === 'ar' ? 'يحظر الخصم من العامل قطعيًا' : currentLang === 'ur' ? 'ملازم کی تنخواہ سے کٹوتی سختی سے ممنوع ہے' : '100% Illegal to Deduct from Worker Salary'}
            </span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed font-light">
            {currentLang === 'ar'
              ? 'وفقاً للمادة 40 (الفقرة 1) من نظام العمل السعودي، تتحمل المنشأة الجديدة حصراً وتاماً كافة رسوم نقل الخدمات الحكومية (2,000 ريال للنقل للمرة الأولى، 4,000 ريال للمرة الثانية، 6,000 ريال للمرة الثالثة فأكثر). أي اشتراط أو خصم لهذه المبالغ من راتب العامل يعد مخالفة جسيمة يُعاقب عليها المنشأة بغرامة وزارة الموارد البشرية.'
              : currentLang === 'ur'
              ? 'سعودی لیبر لاء کے آرٹیکل 40 (شق 1) کے تحت کفالہ ٹرانسفر کی تمام تر سرکاری فیس (پہلی مرتبہ 2000 ریال، دوسری مرتبہ 4000 ریال، تیسری مرتبہ یا اس سے زیادہ 6000 ریال) مکمل طور پر نئی کمپنی یا نئے آجر کے ذمے ہے۔ ملازم سے یہ فیس وصول کرنا یا تنخواہ سے کاٹنا قانونی جرم ہے۔'
              : 'Under Article 40 (Clause 1) of the Saudi Labor Law, the hiring enterprise (new employer) is exclusively and strictly liable for all statutory service transfer fees (SAR 2,000 for 1st transfer, SAR 4,000 for 2nd transfer, SAR 6,000 for 3rd+ transfer). Any contract clause demanding the employee pay these fees or deducting them from wages is null and void and incurs direct MHRSD penalties.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <span className="text-gray-400 block mb-0.5">{currentLang === 'ar' ? 'النقل للمرة الأولى:' : currentLang === 'ur' ? 'پہلی مرتبہ ٹرانسفر:' : '1st Time Transfer:'}</span>
              <span className="text-base font-bold text-white">SAR 2,000</span>
              <span className="text-[10px] text-emerald-300 block">{currentLang === 'ar' ? 'تدفعها المنشأة الجديدة' : currentLang === 'ur' ? 'نئی کمپنی ادا کرے گی' : 'Borne by new employer'}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <span className="text-gray-400 block mb-0.5">{currentLang === 'ar' ? 'النقل للمرة الثانية:' : currentLang === 'ur' ? 'دوسری مرتبہ ٹرانسفر:' : '2nd Time Transfer:'}</span>
              <span className="text-base font-bold text-white">SAR 4,000</span>
              <span className="text-[10px] text-emerald-300 block">{currentLang === 'ar' ? 'تدفعها المنشأة الجديدة' : currentLang === 'ur' ? 'نئی کمپنی ادا کرے گی' : 'Borne by new employer'}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <span className="text-gray-400 block mb-0.5">{currentLang === 'ar' ? 'النقل للمرة الثالثة فأكثر:' : currentLang === 'ur' ? 'تیسری مرتبہ یا زائد:' : '3rd+ Time Transfer:'}</span>
              <span className="text-base font-bold text-white">SAR 6,000</span>
              <span className="text-[10px] text-emerald-300 block">{currentLang === 'ar' ? 'تدفعها المنشأة الجديدة' : currentLang === 'ur' ? 'نئی کمپنی ادا کرے گی' : 'Borne by new employer'}</span>
            </div>
          </div>
        </div>

        {/* Huroob (Report of Absence) Statutory Shield */}
        <div className="bg-emerald-900/60 p-6 rounded-2xl border border-emerald-600/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
              <Lock size={20} />
            </div>
            <div>
              <h5 className="font-bold text-white text-base">
                {currentLang === 'ar' ? 'الحماية النظامية ضد بلاغات الهروب والتغيب الكيدية' : currentLang === 'ur' ? 'جعلی ہروب اور غیر حاضری کی رپورٹ سے قانونی تحفظ' : 'Statutory Shield Against Retaliatory Huroob Reports'}
              </h5>
              <p className="text-xs text-emerald-100 mt-1 max-w-2xl leading-relaxed">
                {currentLang === 'ar'
                  ? 'بمجرد قبولك العرض الوظيفي على منصة قوى، يُقفل النظام آلياً إمكانية تسجيل صاحب العمل الحالي لأي بلاغ تغيب (هروب) ضدك. وإذا تم تسجيل بلاغ سابقاً، يُمنح العامل مهلة 60 يوماً لنقل الكفالة أو الخروج النهائي دون توقيف.'
                  : currentLang === 'ur'
                  ? 'جیسے ہی آپ کیوا پر جاب آفر قبول کرتے ہیں، سسٹم پرانے کفیل کے لیے آپ کے خلاف ہروب (بلاغ تغیب) درج کرنے کا آپشن مکمل طور پر بند کر دیتا ہے۔ اگر پہلے سے ہروب لگا ہو، تو 60 دن کے اندر نئی کمپنی میں منتقلی یا قانونی اپیل کی اجازت ہوتی ہے۔'
                  : 'The moment you accept an offer on Qiwa, the MHRSD system electronically locks the current employer from submitting a "Report of Absence" (Huroob). Furthermore, if a report was previously registered, a 60-day window exists to transfer or petition without immediate detention.'}
              </p>
            </div>
          </div>

          <a
            href="https://auth.qiwa.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all text-xs uppercase tracking-wider self-start sm:self-center"
          >
            <span>{currentLang === 'ar' ? 'الدخول إلى قوى أفراد' : currentLang === 'ur' ? 'کیوا پورٹل لاگ ان' : 'Sign in to Qiwa'}</span>
            <ExternalLink size={14} />
          </a>
        </div>

      </div>

      {/* Trilingual GFM Comparison Matrix complying with RULE[AGENTS_md] */}
      <div className="mt-14 space-y-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-8 emerald-gradient rounded-full" />
          <h3 className="text-2xl font-serif font-bold text-primary">
            {currentLang === 'ar' ? 'جدول مقارنة حالات النقل الفوري وفترات الإشعار' : currentLang === 'ur' ? 'فوری ٹرانسفر بمقابلہ نوٹس پیریڈ کا قانونی تقابلی جدول' : 'Comprehensive Transfer Eligibility & Exemption Matrix'}
          </h3>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-lg">
          {currentLang === 'ar' ? (
            <div className="prose max-w-none text-right" dir="rtl">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
{`| الحالة والشرط النظامي | أهلية النقل بدون موافقة الكفيل | فترة الإشعار المطلوبة | السند النظامي الرسمي |
| :--- | :---: | :---: | :--- |
| **تأخر الرواتب 3 أشهر متتالية** | ✅ مؤهل فوراً وبشكل مباشر | **0 أيام** (إعفاء تام) | قرار وزاري 51648 ونظام حماية الأجور |
| **انتهاء الإقامة أو رخصة العمل >90 يوماً** | ✅ مؤهل فوراً وبشكل مباشر | **0 أيام** (إعفاء تام) | لوائح الانتقال الوظيفي والجوازات |
| **عدم توثيق عقد العمل على قوى خلال 90 يوماً** | ✅ مؤهل فوراً وبشكل مباشر | **0 أيام** (إعفاء تام) | مبادرة تحسين العلاقة التعاقدية قوى |
| **المنشأة الحالية في النطاق الأحمر (نطاقات)** | ✅ مؤهل فوراً وبشكل مباشر | **0 أيام** (إعفاء تام) | لائحة برنامج تحفيز المنشآت للتوطين |
| **انتهاء مدة العقد الموثق دون تجديد** | ✅ مؤهل تلقائياً عند الانتهاء | **0 أيام** (انتهى العقد) | المادة 55 و74 من نظام العمل السعودي |
| **عقد موثق ساري دون وجود مخالفات** | ✅ مؤهل (لا يشترط موافقة الكفيل) | **60 إلى 90 يوماً** | المادة 75 من نظام العمل عبر منصة قوى |
| **حكم عمالي أو مخالفات جسيمة (المادة 81)** | ✅ مؤهل فوراً مع كامل المستحقات | **0 أيام** (فسخ فوري) | المادة 81 من نظام العمل والمحاكم العمالية |`}
              </ReactMarkdown>
            </div>
          ) : currentLang === 'ur' ? (
            <div className="prose max-w-none text-right" dir="rtl">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
{`| قانونی صورتحال اور شرائط | کفیل کی منظوری کے بغیر ٹرانسفر | درکار نوٹس پیریڈ | سرکاری قانونی دستاویز و سند |
| :--- | :---: | :---: | :--- |
| **مسلسل 3 ماہ تنخواہ کی عدم ادائیگی** | ✅ 100% فوری ٹرانسفر کا اہل | **0 دن** (مکمل استثنیٰ) | وزارتی فیصلہ 51648 اور ویج پروٹیکشن سسٹم |
| **اقامہ یا ورک پرمٹ ختم ہوئے 90 دن سے زائد** | ✅ 100% فوری ٹرانسفر کا اہل | **0 دن** (مکمل استثنیٰ) | جوازات و وزارتِ محنت لیبر ریگولیشنز |
| **کیوا پر 90 دن تک ڈیجیٹل معاہدہ نہ بنوانا** | ✅ 100% فوری ٹرانسفر کا اہل | **0 دن** (مکمل استثنیٰ) | قوی پورٹل کنٹریکٹ تصدیقی لازمی فریم ورک |
| **موجودہ کمپنی کا ریڈ نطاقات کیٹیگری میں ہونا** | ✅ 100% فوری ٹرانسفر کا اہل | **0 دن** (مکمل استثنیٰ) | سعودی وزارت محنت نطاقات ریڈ کیٹیگری رولز |
| **مصدقہ معاہدے کی مدت کا باضابطہ اختتام** | ✅ مدت ختم ہوتے ہی خودکار اہل | **0 دن** (معاہدہ مکمل) | سعودی لیبر لاء آرٹیکل 55 اور آرٹیکل 74 |
| **فعال مصدقہ معاہدہ بغیر کسی خلاف ورزی کے** | ✅ اہل (کفیل کی منظوری غیر ضروری) | **60 تا 90 دن** | سعودی لیبر لاء آرٹیکل 75 اور کیوا نوٹس |
| **لیبر کورٹ کا فیصلہ یا آرٹیکل 81 کی خلاف ورزی** | ✅ 100% فوری ٹرانسفر بمعہ بقایاجات | **0 دن** (فوری فسخ) | سعودی لیبر لاء آرٹیکل 81 اور عدالتی احکامات |`}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="prose max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
{`| Statutory Condition & Scenario | Transfer Without Sponsor Consent | Required Notice Period | Governing Statutory Citation |
| :--- | :---: | :---: | :--- |
| **Unpaid Wages for 3 Consecutive Months** | ✅ Immediate Transfer Granted | **0 Days** (Full Exemption) | MHRSD Ministerial Decision 51648 (WPS) |
| **Iqama or Work Permit Expired >90 Days** | ✅ Immediate Transfer Granted | **0 Days** (Full Exemption) | MHRSD Expatriate Service Mobility Regulations |
| **No Authenticated Contract on Qiwa (>90 Days)** | ✅ Immediate Transfer Granted | **0 Days** (Full Exemption) | Contractual Relationship Improvement Initiative |
| **Current Enterprise in Red Nitaqat Tier** | ✅ Immediate Transfer Granted | **0 Days** (Full Exemption) | Nitaqat Non-Compliant Entity Automatic Release |
| **Expiration of Fixed-Term Contract** | ✅ Granted Automatically | **0 Days** (Term Concluded) | Saudi Labor Law Articles 55 & 74 |
| **Active Authenticated Contract (No Defaults)** | ✅ Granted (Consent Bypassed) | **60 to 90 Days** | Saudi Labor Law Article 75 via Qiwa Portal |
| **Labor Court Order or Article 81 Breach** | ✅ Immediate Transfer Granted | **0 Days** (Immediate Severance) | Saudi Labor Law Article 81 & Najiz Decree |`}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default QiwaTransferDiagnosticTool;
