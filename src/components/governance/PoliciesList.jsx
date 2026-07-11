import React, { useState } from 'react';
import { FileText, Download, Eye, Calendar, FilePieChart } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const policies = [
  {
    id: 1,
    title: 'السياسات المالية والمحاسبية',
    arabicTitle: 'سياسات المالية و المحاسبية',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سيات-المالية-و-المحاسبية-جمعية-اثاثي-6.pdf',
    category: 'مالية',
    date: 'سبتمبر 2025',
    version: 'الإصدار الثالث',
  },
  {
    id: 2,
    title: 'سياسة الإبلاغ عن المخالفات وحماية مقدمي البلاغات',
    arabicTitle: 'سياسة الإبلاغ عن المخالفات وحماية مقدمي البلاغات',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-الإبلاغ-عن-المخالفات-وحماية-مقدمي-البلاغات-جمعية-اثاثي.pdf',
    category: 'امتثال',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 3,
    title: 'سياسة الاحتفاظ بالوثائق وإتلافها',
    arabicTitle: 'سياسة الاحتفاظ بالوثائق و اتلافها',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-الاحتفاظ-بالوثائق-و-اتلافها.pdf',
    category: 'إدارية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 4,
    title: 'سياسة الاشتباه بعمليات غسل الأموال وجرائم تمويل الإرهاب',
    arabicTitle: 'سياسة الاشتباه بعمليات غسل الأموال وجرائم تمويل الإرهاب',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-الاشتباه-بعمليات-غسل-الأموال-وجرائم-تمويل-الإرهاب-جمعية-اثاثي.pdf',
    category: 'امتثال',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 5,
    title: 'سياسة التعامل مع الشركاء المنفذين والأطراف الثالثة',
    arabicTitle: 'سياسة التعامل مع الشركاء المنفذين والأطراف الثلاثة',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-التعامل-مع-الشركاء-المنفذين-والأطراف-الثلاثة-حمعية-اثاثي.pdf',
    category: 'إدارية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 6,
    title: 'سياسة المكافآت والامتيازات',
    arabicTitle: 'سياسة المكافآت و الامتيازات',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-المكافات-و-الامتيازات-جمعية-اثاثي.pdf',
    category: 'موارد بشرية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 7,
    title: 'سياسة الوقاية من عمليات غسيل الأموال وجرائم تمويل الإرهاب',
    arabicTitle: 'سياسة الوقاية من عمليات غسيل الأموال وجرائم تمويل الإرهاب',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-الوقاية-من-عمليات-غسيل-الأموال-وجرائم-تمويل-الارهاب-جمعية-اثاثي.pdf',
    category: 'امتثال',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 8,
    title: 'سياسة تعارض المصالح',
    arabicTitle: 'سياسة تعارض المصالح',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-تعارض-المصالح-جمعية-اثاثي.pdf',
    category: 'حوكمة',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 9,
    title: 'سياسة جمع التبرعات',
    arabicTitle: 'سياسة جمع التبرعات',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-جمع-التبرعات-جمعية-اثاثي.pdf',
    category: 'مالية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 10,
    title: 'سياسة خصوصية البيانات',
    arabicTitle: 'سياسة خصوصية البيانات',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-حفظ-البيانات-جمعية-اثاثي.pdf',
    category: 'تقنية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 11,
    title: 'سياسة قواعد السلوك',
    arabicTitle: 'سياسة قواعد السلوك',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سياسة-قواعد-السلوك-جمعية-اثاثي.pdf',
    category: 'موارد بشرية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 12,
    title: 'سياسة تنظيم العلاقة مع المستفيدين',
    arabicTitle: 'سياسة تنظيم العلاقة مع المستفيدين',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سيسة-تنظيم-العلاقة-مع-المستفيدين-جمعية-اثاثي.pdf',
    category: 'خدمات',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 13,
    title: 'سياسة إدارة المتطوعين',
    arabicTitle: 'سياسة إدارة المتطوعين',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/سجل-ادارة-المتطعين-جمعية-اثاثي.pdf',
    category: 'موارد بشرية',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
  {
    id: 14,
    title: 'الميثاق الأخلاقي',
    arabicTitle: 'الميثاق الاخلاقي',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/الميثاق-الاخلاقي-جمعية-اثاثي.pdf',
    category: 'حوكمة',
    date: 'أكتوبر 2025',
    version: 'الإصدار الأول',
  },
];

const categories = ['الكل', 'مالية', 'حوكمة', 'امتثال', 'موارد بشرية', 'إدارية', 'خدمات', 'تقنية'];

export default function PoliciesList({ searchTerm }) {
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = searchTerm === '' || 
      policy.title.includes(searchTerm) || 
      policy.arabicTitle.includes(searchTerm);
    const matchesCategory = selectedCategory === 'الكل' || policy.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (url, title) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-gold text-black font-bold'
                : 'bg-white/5 text-[rgb(var(--text-secondary))] hover:bg-gold/20 hover:text-gold'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Policies Grid */}
      {filteredPolicies.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[rgb(var(--text-secondary))]">لا توجد سياسات تطابق بحثك</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredPolicies.map((policy) => (
            <GlassCard key={policy.id} className="p-4 hover:border-gold/30 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="w-5 h-5 text-gold" />
                    <h3 className="font-bold text-[rgb(var(--text-primary))]">{policy.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gold/20 text-gold">
                      {policy.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-[rgb(var(--text-secondary))] items-center">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold/60" /> {policy.date}</span>
                    <span className="flex items-center gap-1"><FilePieChart className="w-3.5 h-3.5 text-gold/60" /> {policy.version}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleView(policy.fileUrl)}
                    className="px-3 py-1.5 rounded-lg border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-1 text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    معاينة
                  </button>
                  <button
                    onClick={() => handleDownload(policy.fileUrl, policy.title)}
                    className="px-3 py-1.5 rounded-lg bg-gold/20 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-1 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    تحميل PDF
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 p-4 rounded-xl bg-gold/5 border border-gold/20 text-center">
        <p className="text-sm text-[rgb(var(--text-secondary))]">
          إجمالي السياسات: <span className="text-gold font-bold">{filteredPolicies.length}</span> من أصل {policies.length}
        </p>
      </div>
    </div>
  );
}