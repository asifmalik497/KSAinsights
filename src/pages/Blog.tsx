import React, { useState, useEffect, useMemo, Component, Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Search, Calendar, User, ArrowRight, ArrowLeft, Mic, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db, isQuotaError, setQuotaExceeded, isQuotaExceeded } from '../firebase';
import { blogPosts as staticPosts } from '../data/posts';
import { ZATCA_WAIVER_FAQS } from '../data/zatcaPenaltyWaiverPost';
import { useDevice } from '../contexts/DeviceContext';
import { BlogPost } from '../types';
import { useSearchParams, useParams, useNavigate, Link } from 'react-router-dom';
import { getLanguage, cn, findPostById } from '../lib/utils';
import SEO from '../components/SEO';

const AirShowInteractiveViewer = lazy(() =>
  import('../components/AirShowInteractiveViewer').then(m => ({ default: m.AirShowInteractiveViewer }))
);
const AirShowLiveTelecastHub = lazy(() =>
  import('../components/AirShowLiveTelecastHub').then(m => ({ default: m.AirShowLiveTelecastHub }))
);
const QiwaLaborInteractiveHub = lazy(() =>
  import('../components/QiwaLaborInteractiveHub').then(m => ({ default: m.QiwaLaborInteractiveHub }))
);
const ZatcaWaiverInteractiveHub = lazy(() =>
  import('../components/ZatcaWaiverInteractiveHub').then(m => ({ default: m.ZatcaWaiverInteractiveHub }))
);

type LocalizedValue = string | { en?: string; ar?: string; ur?: string } | undefined | null;

function resolveLocalizedText(value: LocalizedValue, lang: 'en' | 'ar' | 'ur'): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.ar || value.ur || '';
}

class ArticleErrorBoundary extends Component<
  { children: React.ReactNode; onBack: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onBack: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Blog article render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 text-center my-8">
          <AlertCircle className="w-10 h-10 text-amber-600 mx-auto mb-4" />
          <h3 className="text-xl font-serif font-bold text-primary mb-2">
            Unable to display interactive section
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            An unexpected formatting issue occurred while rendering part of this report.
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              this.props.onBack();
            }}
            className="emerald-gradient text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest"
          >
            Back to All Articles
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const Blog: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { isDesktop } = useDevice();
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [dynamicPosts, setDynamicPosts] = useState<BlogPost[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentLang = getLanguage(i18n.language);
  const isRTL = currentLang === 'ar' || currentLang === 'ur';

  // Memoize all combined posts so staticPosts are always available immediately with zero blocking
  const allPosts = useMemo(() => {
    const normalizedDynamic = dynamicPosts.map((dp, idx) => ({
      ...dp,
      id: dp.id || `dynamic-post-${idx}`,
      author: dp.author || 'KSA Insights Editorial Desk',
      category: dp.category || 'Market Insights',
      date: dp.date || '2026',
      images: Array.isArray(dp.images) ? dp.images : [],
    }));
    const combined = [
      ...normalizedDynamic,
      ...staticPosts.filter(sp => !normalizedDynamic.some(dp => dp.id === sp.id)),
    ];
    const seen = new Set<string>();
    return combined.filter((p, i) => {
      const postId = p.id || `post-${i}`;
      if (seen.has(postId)) return false;
      seen.add(postId);
      return true;
    });
  }, [dynamicPosts]);

  // Derive selected post cleanly from URL param and catalog
  const selectedPost = useMemo(() => {
    if (!id || allPosts.length === 0) return null;
    return findPostById(allPosts, id) || null;
  }, [id, allPosts]);

  const relatedPosts = useMemo(() => {
    if (!selectedPost) return [];
    return allPosts
      .filter(p => p.id !== selectedPost.id)
      .sort((a, b) => {
        const aSame = a.category === selectedPost.category ? 1 : 0;
        const bSame = b.category === selectedPost.category ? 1 : 0;
        return bSame - aSame;
      })
      .slice(0, 3);
  }, [allPosts, selectedPost]);

  const handleClosePost = () => {
    navigate('/blog');
  };

  // Scroll cleanly to top whenever opening or switching an article
  useEffect(() => {
    if (id) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setScrollProgress(0);
    }
  }, [id]);

  // Track window scroll progress when viewing an article
  useEffect(() => {
    if (!selectedPost) return;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        setScrollProgress(pct);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [selectedPost]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && id) {
        handleClosePost();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [id]);

  // Non-blocking background sync of Firestore dynamic blog posts
  useEffect(() => {
    if (isQuotaExceeded()) {
      return;
    }
    const q = query(collection(db, 'blog_posts'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const posts = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          ...data,
          id: data.id || doc.id,
        };
      }) as BlogPost[];

      posts.sort((a: any, b: any) => {
        const timeA = a.createdAt?.toMillis?.() || (a.date ? new Date(a.date).getTime() : 0);
        const timeB = b.createdAt?.toMillis?.() || (b.date ? new Date(b.date).getTime() : 0);
        return timeB - timeA;
      });

      setDynamicPosts(posts);
    }, (error) => {
      if (isQuotaError(error)) {
        setQuotaExceeded(true);
      } else {
        console.warn("Notice: Dynamic posts subscription update:", error?.message || error);
      }
    });

    return () => unsubscribe();
  }, []);

  // JSON-LD for Blog Listing
  const blogListingJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": t('blog.title'),
    "description": t('blog.subtitle'),
    "publisher": {
      "@type": "Organization",
      "name": "KSA Insights",
      "logo": {
        "@type": "ImageObject",
        "url": "https://picsum.photos/seed/riyadh/200/200"
      }
    }
  };

  const getPostKeywords = (post: BlogPost): string => {
    if (post.keywords) {
      if (Array.isArray(post.keywords)) {
        return post.keywords.join(', ');
      }
      const p = post.keywords as { ur?: string[]; ar?: string[]; en?: string[] };
      const currentList = p[currentLang as 'ur' | 'ar' | 'en'] || [];
      const arList = p.ar || [];
      const urList = p.ur || [];
      const enList = p.en || [];
      const combined = Array.from(new Set([...currentList, ...arList, ...urList, ...enList]));
      return combined.join(', ');
    }
    const tCur = resolveLocalizedText(post.title as any, currentLang);
    const tEn = resolveLocalizedText(post.title as any, 'en');
    return `${tCur}, ${tEn}, KSA Insights, Saudi Vision 2030`;
  };

  // JSON-LD for Selected Post
  const getPostJsonLd = (post: BlogPost) => {
    const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://ksainsights.com';
    const titleText = resolveLocalizedText(post.title as any, currentLang);
    const excerptText = resolveLocalizedText(post.excerpt as any, currentLang);
    const contentText = resolveLocalizedText(post.content as any, currentLang);

    return [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": titleText,
        "keywords": getPostKeywords(post),
        "image": post.images || [],
        "datePublished": post.date,
        "dateModified": post.date,
        "author": {
          "@type": "Person",
          "name": post.author || "Strategic Analyst",
          "jobTitle": "Strategic Analyst",
          "description": "Expert analyst specializing in Saudi Vision 2030, economic transformation, and regional residency regulations.",
          "url": `${origin}/about`
        },
        "publisher": {
          "@type": "Organization",
          "name": "KSA Insights",
          "logo": {
            "@type": "ImageObject",
            "url": "https://picsum.photos/seed/riyadh/200/200"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${origin}/blog/${post.id}`
        },
        "description": excerptText,
        "articleBody": contentText
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${origin}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": `${origin}/blog`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": titleText,
            "item": `${origin}/blog/${post.id}`
          }
        ]
      },
      ...((post.id === 'ksa-national-defence-day-air-shows-2026' || post.id === 'riyadh-jeddah-96-national-day-events-discounts-guide') ? [{
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": titleText,
        "description": excerptText,
        "thumbnailUrl": post.images?.[0] ? `${origin}${post.images[0]}` : "",
        "uploadDate": "2026-09-19T10:00:00+03:00",
        "duration": "PT36S",
        "contentUrl": `${origin}/blog/${post.id}`,
        "embedUrl": `${origin}/blog/${post.id}`
      }] : []),
      ...(post.id === 'zatca-penalty-waiver-december-31-2026-guide' ? [{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": (ZATCA_WAIVER_FAQS[currentLang] || ZATCA_WAIVER_FAQS.en).map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }] : [])
    ];
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = i18n.language === 'ar' ? 'ar-SA' : i18n.language === 'ur' ? 'ur-PK' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const activeCategory = searchParams.get('category') || 'All';
  const categories = ['All', 'Education', 'Geopolitics & Security', 'Legal & Residency', 'Vision 2030', 'Market Insights', 'Fintech', 'Tourism', 'Business', 'Environment', 'Sports', 'Society', 'Logistics', 'Lifestyle'];

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const activeCatLower = activeCategory.trim().toLowerCase();

    return allPosts.filter(post => {
      const titleEn = resolveLocalizedText(post.title as any, 'en').toLowerCase();
      const titleAr = resolveLocalizedText(post.title as any, 'ar').toLowerCase();
      const titleUr = resolveLocalizedText(post.title as any, 'ur').toLowerCase();
      const excerptEn = resolveLocalizedText(post.excerpt as any, 'en').toLowerCase();
      const excerptAr = resolveLocalizedText(post.excerpt as any, 'ar').toLowerCase();
      const excerptUr = resolveLocalizedText(post.excerpt as any, 'ur').toLowerCase();
      const catText = (post.category || '').toLowerCase();

      const matchesSearch = !q ||
        titleEn.includes(q) || titleAr.includes(q) || titleUr.includes(q) ||
        excerptEn.includes(q) || excerptAr.includes(q) || excerptUr.includes(q) ||
        catText.includes(q);

      const postCatLower = catText.trim();
      const matchesCategory = activeCategory === 'All' ||
        postCatLower === activeCatLower ||
        postCatLower.includes(activeCatLower) ||
        activeCatLower.includes(postCatLower) ||
        (activeCatLower.includes('geopolitic') && postCatLower.includes('geopolitic'));

      return matchesSearch && matchesCategory;
    });
  }, [allPosts, searchQuery, activeCategory]);

  // Dedicated Full-Page Article View when /blog/:id is active
  if (id) {
    if (!selectedPost) {
      const notFoundTitle =
        currentLang === 'ar'
          ? 'المقال غير موجود'
          : currentLang === 'ur'
          ? 'مضمون دستیاب نہیں ہے'
          : 'Article Not Found';
      const notFoundDescription =
        currentLang === 'ar'
          ? 'تعذر العثور على المقال المطلوب. يمكنك استكشاف جميع المقالات والتقارير الاستراتيجية في المدونة.'
          : currentLang === 'ur'
          ? 'مطلوبہ مضمون نہیں ملا۔ آپ بلاگ کے مرکزی صفحے پر تمام تحقیقی رپورٹس دیکھ سکتے ہیں۔'
          : 'The requested insight could not be located. Explore all published reports in the KSA Insights archive.';

      return (
        <div className="bg-paper min-h-screen py-24 px-4">
          <SEO
            title={notFoundTitle}
            description={notFoundDescription}
            noindex
            robots="noindex, nofollow"
          />
          <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] p-10 md:p-16 text-center premium-shadow border border-gray-100">
            <AlertCircle className="w-12 h-12 text-secondary mx-auto mb-6" />
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              {currentLang === 'ar' ? 'المقال غير موجود' : currentLang === 'ur' ? 'مضمون دستیاب نہیں ہے' : 'Article Not Found'}
            </h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              {currentLang === 'ar'
                ? 'تعذر العثور على المقال المطلوب. يمكنك استكشاف جميع المقالات والتقارير الاستراتيجية في المدونة.'
                : currentLang === 'ur'
                ? 'مطلوبہ مضمون نہیں ملا۔ آپ بلاگ کے مرکزی صفحے پر تمام تحقیقی رپورٹس دیکھ سکتے ہیں۔'
                : 'The requested insight could not be located. Explore all published reports in the KSA Insights archive.'}
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 emerald-gradient text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all premium-shadow"
            >
              <ArrowLeft size={16} className="rtl:rotate-180" />
              {currentLang === 'ar' ? 'العودة إلى المدونة' : currentLang === 'ur' ? 'تمام مضامین دیکھیں' : 'Back to All Insights'}
            </Link>
          </div>
        </div>
      );
    }

    const articleTitle = resolveLocalizedText(selectedPost.title as any, currentLang);
    const articleExcerpt = resolveLocalizedText(selectedPost.excerpt as any, currentLang);
    const articleContent = resolveLocalizedText(selectedPost.content as any, currentLang);
    const authorName = selectedPost.author || 'KSA Insights Editorial Desk';

    return (
      <div className="bg-paper min-h-screen relative">
        <SEO
          title={articleTitle}
          description={articleExcerpt}
          ogImage={selectedPost.images?.[0] || 'https://picsum.photos/seed/ksa-blog/1200/630'}
          ogType="article"
          keywords={getPostKeywords(selectedPost)}
          jsonLd={getPostJsonLd(selectedPost)}
        />

        {/* Reading Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-[70] pointer-events-none">
          <div
            className="h-full gold-gradient shadow-[0_0_12px_#D4AF37] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <article className="max-w-6xl mx-auto px-4 pt-10 pb-28" dir={isRTL ? 'rtl' : 'ltr'}>
          {/* Top Navigation Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleClosePost}
              className="inline-flex items-center gap-2.5 bg-white hover:bg-primary hover:text-white text-primary px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest border border-gray-200 transition-all shadow-sm cursor-pointer"
            >
              <ArrowLeft size={16} className="rtl:rotate-180" />
              <span>{currentLang === 'ar' ? 'العودة إلى جميع المقالات' : currentLang === 'ur' ? 'تمام مضامین پر واپس جائیں' : 'Back to All Articles'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
              <span className="gold-gradient text-primary px-5 py-2 rounded-full shadow-sm">
                {selectedPost.category}
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100">
                <Calendar size={14} className="text-secondary" />
                {selectedPost.date}
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100">
                <User size={14} className="text-secondary" />
                {authorName}
              </span>
            </div>
          </div>

          {/* Main Article Container */}
          <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden premium-shadow border border-gray-100">
            {/* Hero Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[280px] sm:h-[360px] md:h-[420px] p-2 bg-gray-50">
              <div className={cn(
                "h-full overflow-hidden rounded-3xl",
                (selectedPost.images || []).length > 1 ? "md:col-span-2" : "md:col-span-4"
              )}>
                <img
                  src={selectedPost.images?.[0] || 'https://picsum.photos/seed/ksa-blog/1200/800'}
                  alt={articleTitle}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {(selectedPost.images || []).slice(1, 3).map((img, i) => (
                <div key={`gallery-img-${i}`} className="h-full overflow-hidden rounded-3xl hidden md:block">
                  <img
                    src={img}
                    alt={`${articleTitle} ${i + 2}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>

            <div className="px-6 py-12 md:px-20 md:py-16 max-w-5xl mx-auto">
              {/* Article Heading & Excerpt */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-primary mb-8 leading-[1.15] tracking-tight">
                {articleTitle}
              </h1>

              {articleExcerpt && (
                <p className="text-lg md:text-2xl text-gray-600 font-light leading-relaxed mb-12 pb-10 border-b border-gray-100">
                  {articleExcerpt}
                </p>
              )}

              <ArticleErrorBoundary onBack={handleClosePost}>
                <Suspense fallback={<div className="my-8 p-6 rounded-2xl bg-paper text-center text-xs font-bold uppercase tracking-widest text-gray-400">Loading interactive toolkit...</div>}>
                  {(selectedPost.id === 'ksa-national-defence-day-air-shows-2026' || selectedPost.id === 'riyadh-jeddah-96-national-day-events-discounts-guide') && (
                    <div className="mb-12">
                      <AirShowLiveTelecastHub />
                      <AirShowInteractiveViewer heroImage={selectedPost.images?.[0]} />
                    </div>
                  )}

                  {selectedPost.id === 'complete-qiwa-labor-law-iqama-guide-2026' && (
                    <div className="mb-12">
                      <QiwaLaborInteractiveHub />
                    </div>
                  )}

                  {selectedPost.id === 'zatca-penalty-waiver-december-31-2026-guide' && (
                    <div className="mb-12">
                      <ZatcaWaiverInteractiveHub />
                    </div>
                  )}
                </Suspense>

                {/* Article Markdown Content */}
                <div className="prose prose-lg md:prose-xl max-w-none text-gray-700 leading-relaxed font-light">
                  {articleContent ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ node, ...props }) => (
                          <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary hover:underline font-bold transition-all"
                          />
                        ),
                        table: ({ node, ...props }) => (
                          <div className="overflow-x-auto my-10 rounded-2xl border border-emerald-900/10 shadow-xl bg-gradient-to-b from-white to-emerald-50/20 p-2 ring-1 ring-black/5">
                            <table {...props} className="min-w-full text-sm border-collapse" />
                          </div>
                        ),
                        thead: ({ node, ...props }) => (
                          <thead {...props} className="bg-primary text-white rounded-t-xl" />
                        ),
                        th: ({ node, ...props }) => (
                          <th {...props} className="px-6 py-4 text-left rtl:text-right text-xs font-bold text-secondary uppercase tracking-[0.2em] border-b border-emerald-800" />
                        ),
                        td: ({ node, ...props }) => (
                          <td {...props} className="px-6 py-4 text-sm text-gray-700 border-b border-gray-100/80 font-normal" />
                        ),
                        tr: ({ node, ...props }) => (
                          <tr {...props} className="hover:bg-emerald-50/40 transition-colors even:bg-gray-50/50" />
                        ),
                        blockquote: ({ node, ...props }) => (
                          <blockquote {...props} className="relative p-6 md:p-8 my-10 bg-gradient-to-br from-emerald-900/[0.04] via-amber-500/[0.03] to-transparent border-l-4 border-secondary rtl:border-l-0 rtl:border-r-4 rounded-3xl overflow-hidden shadow-sm text-lg md:text-xl font-sans text-gray-800 leading-relaxed ring-1 ring-black/5">
                            {props.children}
                          </blockquote>
                        ),
                        h1: ({ node, ...props }) => (
                          <h2 {...props} className="text-3xl md:text-4xl font-serif font-bold text-primary mt-14 mb-6 tracking-tight" />
                        ),
                        h2: ({ node, ...props }) => (
                          <h2 {...props} className="text-2xl md:text-4xl font-serif font-bold text-primary mt-16 mb-8 tracking-tight flex items-center gap-4">
                            <span className="w-8 h-[2px] emerald-gradient rounded-full hidden md:block shrink-0" />
                            <span>{props.children}</span>
                          </h2>
                        ),
                        h3: ({ node, ...props }) => (
                          <h3 {...props} className="text-xl md:text-2xl font-serif font-bold text-primary/90 mt-10 mb-5 tracking-tight" />
                        ),
                        p: ({ node, children, ...props }) => {
                          const isImage = node?.children?.some((child: any) => child.tagName === 'img');
                          if (isImage) return <div className="mb-8">{children}</div>;
                          return <p {...props} className="mb-8 text-lg md:text-xl font-light leading-relaxed text-gray-700">{children}</p>;
                        },
                        ul: ({ node, ...props }) => (
                          <ul {...props} className="mb-8 space-y-3 list-disc ps-6 text-gray-700" />
                        ),
                        ol: ({ node, ...props }) => (
                          <ol {...props} className="mb-8 space-y-3 list-decimal ps-6 text-gray-700" />
                        ),
                        li: ({ node, ...props }) => (
                          <li {...props} className="text-lg font-light leading-relaxed text-gray-700" />
                        ),
                        strong: ({ node, ...props }) => (
                          <strong {...props} className="font-bold text-primary" />
                        ),
                        hr: ({ node, ...props }) => (
                          <hr {...props} className="my-14 border-0 h-[1px] emerald-gradient opacity-20" />
                        ),
                        img: ({ node, ...props }) => (
                          <div className="my-12 group relative">
                            <img
                              {...props}
                              className="rounded-3xl shadow-2xl mx-auto"
                              referrerPolicy="no-referrer"
                            />
                            {props.alt && (
                              <div className="mt-3 text-center text-xs text-gray-500 font-medium">
                                {props.alt}
                              </div>
                            )}
                          </div>
                        ),
                      }}
                    >
                      {articleContent}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-gray-500 italic">{articleExcerpt}</p>
                  )}
                </div>
              </ArticleErrorBoundary>

              {/* Author & Back Button Footer */}
              <div className="mt-16 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 emerald-gradient rounded-2xl flex items-center justify-center text-white font-serif font-bold text-2xl premium-shadow shrink-0">
                    {authorName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-serif font-bold text-2xl text-primary">{authorName}</div>
                    <div className="text-xs text-secondary font-bold uppercase tracking-widest">{t('blog.authorRole')}</div>
                  </div>
                </div>
                <button
                  onClick={handleClosePost}
                  className="emerald-gradient text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all premium-shadow uppercase tracking-widest text-xs cursor-pointer"
                >
                  {t('blog.closeArticle')}
                </button>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-8">
                {currentLang === 'ar' ? 'تقارير ذات صلة' : currentLang === 'ur' ? 'متعلقہ رپورٹس' : 'More Strategic Insights'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((post, idx) => (
                  <Link
                    key={`related-${post.id}-${idx}`}
                    to={`/blog/${post.id}`}
                    className="bg-white rounded-[2rem] overflow-hidden premium-shadow border border-gray-100 flex flex-col group hover:-translate-y-1 transition-all duration-300 text-start"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.images?.[0] || 'https://picsum.photos/seed/ksa-blog/1200/800'}
                        alt={resolveLocalizedText(post.title as any, currentLang)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 gold-gradient text-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-3">
                        {post.date}
                      </div>
                      <h3 className="text-lg font-serif font-bold text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2">
                        {resolveLocalizedText(post.title as any, currentLang)}
                      </h3>
                      <span className="mt-auto text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                        {t('blog.readMore')}
                        <ArrowRight size={14} className="rtl:rotate-180" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen relative overflow-hidden">
      <SEO
        title={t('blog.title')}
        description={t('blog.subtitle')}
        jsonLd={blogListingJsonLd}
      />

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] emerald-gradient opacity-[0.03] rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] gold-gradient opacity-[0.03] rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 pt-24 md:pt-32 pb-32 relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-8 leading-tight">
              {t('blog.title')}
            </h1>
            <p className="text-gray-500 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
              {t('blog.subtitle')}
            </p>
          </motion.div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col items-center mb-16 md:mb-20 gap-10">
          <div className="relative w-full md:w-[600px] group">
            <div className="absolute inset-0 emerald-gradient opacity-10 blur-2xl group-hover:opacity-20 transition-opacity rounded-full" />
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary" size={24} />
              <input
                type="text"
                placeholder={t('blog.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/80 backdrop-blur-md border border-gray-100 rounded-[2rem] py-5 pl-16 pr-16 focus:outline-none focus:border-secondary transition-all shadow-xl font-medium text-primary placeholder:text-gray-400"
              />
              <button
                onClick={startListening}
                className={cn(
                  "absolute right-6 top-1/2 -translate-y-1/2 transition-all duration-300",
                  isListening ? "text-secondary scale-125" : "text-gray-400 hover:text-secondary"
                )}
                title="Voice Search"
              >
                {isListening ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Mic size={24} />
                  </motion.div>
                ) : (
                  <Mic size={24} />
                )}
              </button>
            </div>
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-14 left-1/2 -translate-x-1/2 emerald-gradient text-white px-6 py-2 rounded-full text-xs font-bold shadow-2xl whitespace-nowrap uppercase tracking-widest"
              >
                Listening...
              </motion.div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 md:px-8 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'emerald-gradient text-white shadow-xl shadow-emerald-900/20 scale-105'
                    : 'bg-white text-primary border border-gray-100 hover:border-secondary/30 premium-shadow'
                }`}
              >
                {cat === 'All' ? t('blog.all') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-12 text-center premium-shadow border border-gray-100 max-w-2xl mx-auto">
            <h2 className="text-2xl font-serif font-bold text-primary mb-3">
              {currentLang === 'ar' ? 'لا توجد مقالات مطابقة' : currentLang === 'ur' ? 'کوئی متعلقہ مضمون نہیں ملا' : 'No Matching Articles Found'}
            </h2>
            <p className="text-gray-500 mb-6">
              {currentLang === 'ar'
                ? 'جرب تعديل كلمات البحث أو اختيار تصنيف آخر.'
                : currentLang === 'ur'
                ? 'تلاش کے الفاظ تبدیل کریں یا تمام کیٹیگریز دیکھیں۔'
                : 'Try clearing your search query or switching back to all categories.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="emerald-gradient text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              {t('blog.all')}
            </button>
          </div>
        ) : (
          <div className={cn(
            "grid gap-10 md:gap-14",
            isDesktop ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
          )}>
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.id ? `blog-post-${post.id}-${idx}` : `blog-post-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.03, 0.25) }}
              >
                <Link
                  to={`/blog/${post.id}`}
                  className="bg-white rounded-[2.5rem] overflow-hidden premium-shadow border border-gray-100 flex flex-col group cursor-pointer hover:-translate-y-2 transition-all duration-500 h-full text-start"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={post.images?.[0] || 'https://picsum.photos/seed/ksa-blog/1200/800'}
                      alt={resolveLocalizedText(post.title as any, currentLang)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 gold-gradient text-primary px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex-grow flex flex-col">
                    <div className="flex items-center gap-6 text-gray-400 text-[10px] mb-5 font-bold uppercase tracking-[0.2em]">
                      <span className="flex items-center gap-2"><Calendar size={14} className="text-secondary" /> {post.date}</span>
                      <span className="flex items-center gap-2"><User size={14} className="text-secondary" /> {post.author}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-5 leading-tight group-hover:text-secondary transition-colors">
                      {resolveLocalizedText(post.title as any, currentLang)}
                    </h2>
                    <p className="text-gray-500 mb-8 line-clamp-3 leading-relaxed font-light">
                      {resolveLocalizedText(post.excerpt as any, currentLang)}
                    </p>
                    <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                      <span className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group/btn">
                        {t('blog.readMore')}
                        <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform rtl:rotate-180" />
                      </span>
                      <div className="flex -space-x-3 rtl:space-x-reverse">
                        {(post.images || []).slice(1, 4).map((img, i) => (
                          <div key={`preview-img-${i}`} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden premium-shadow">
                            <img src={img} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;

