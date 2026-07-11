import React from 'react';
import { ClipboardList, Download, Eye, Calendar } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const procedures = [
  {
    id: 1,
    title: 'الدليل التعريفي لمجلس الإدارة',
    arabicTitle: 'الدليل التعريفي لمجلس الادارة',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/الدليل-التعريفي-لمجلس-الادارة-جمعيى-اثاثي.pdf',
    description: 'تعريف بأعضاء مجلس الإدارة واختصاصاتهم وآليات العمل',
    date: 'أكتوبر 2025',
  },
  {
    id: 2,
    title: 'دليل أنواع العضويات',
    arabicTitle: 'دليل اناع العضويات',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/دليل-اناع-العضويات.pdf',
    description: 'تصنيفات العضوية في الجمعية وشروط كل نوع',
    date: 'أكتوبر 2025',
  },
  {
    id: 3,
    title: 'دليل تقييم المخاطر المتأصلة والكامنة',
    arabicTitle: 'دليل تقييم المخاطر المتأصلة و الكامنة',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/دليل-تقييم-المخاطر-المتأصلة-و-الكامنة-جمعية-اثاثي.pdf',
    description: 'منهجية تقييم وإدارة المخاطر في الجمعية',
    date: 'أكتوبر 2025',
  },
  {
    id: 4,
    title: 'آلية قبول أعضاء الجمعية العمومية',
    arabicTitle: 'الية قبول اعضاء الجمعية العمومية',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/الية-قبول-اعضاء-الجمعية-العمومية-جمعية-اثاثي.pdf',
    description: 'إجراءات التقدم لعضوية الجمعية العمومية وشروط القبول',
    date: 'أكتوبر 2025',
  },
  {
    id: 5,
    title: 'إجراءات فحص لضمان معايير عالية عند التوظيف',
    arabicTitle: 'إجراءات فحص لضمان معايير عالية عند التوظيف',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/Copy-of-سياسة-آليات-الرقابة-والإشراف-على-جمعية-وفروعها-ومكاتبها-وتقييمها-2024-م.pdf',
    description: 'آليات التوظيف والفحص لاختيار الكفاءات المناسبة',
    date: 'أكتوبر 2025',
  },
  {
    id: 6,
    title: 'سجل المخاطر المحتملة',
    arabicTitle: 'سجل المخاطر المحتملة',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/Copy-of-سجل-المخاطر-المحتملة-جمعية-اثاثي.pdf',
    description: 'تسجيل وتصنيف ومتابعة المخاطر المحتملة على الجمعية',
    date: 'أكتوبر 2025',
  },
];

export default function ProceduresList({ searchTerm }) {
  const filteredProcedures = procedures.filter(proc =>
    searchTerm === '' || 
    proc.title.includes(searchTerm) || 
    proc.arabicTitle.includes(searchTerm)
  );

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
    <div className="space-y-4">
      {filteredProcedures.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[rgb(var(--text-secondary))]">لا توجد أدلة أو إجراءات تطابق بحثك</p>
        </div>
      ) : (
        filteredProcedures.map((procedure) => (
          <GlassCard key={procedure.id} className="p-5 hover:border-gold/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <ClipboardList className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-[rgb(var(--text-primary))]">{procedure.title}</h3>
                  <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{procedure.description}</p>
                  <span className="text-xs text-[rgb(var(--text-secondary))] flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-gold/60" /> {procedure.date}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleView(procedure.fileUrl)}
                  className="px-3 py-1.5 rounded-lg border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-1 text-sm"
                >
                  <Eye className="w-4 h-4" />
                  معاينة
                </button>
                <button
                  onClick={() => handleDownload(procedure.fileUrl, procedure.title)}
                  className="px-3 py-1.5 rounded-lg bg-gold/20 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-1 text-sm"
                >
                  <Download className="w-4 h-4" />
                  تحميل PDF
                </button>
              </div>
            </div>
          </GlassCard>
        ))
      )}
    </div>
  );
}