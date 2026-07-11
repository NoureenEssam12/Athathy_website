import React from 'react';
import { BookOpen, Download, Eye, Calendar } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const regulations = [
  {
    id: 1,
    title: 'اللائحة المالية',
    arabicTitle: 'اللائحة المالية',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/Copy-of-Copy-of-الائحة-المالية-جمعية-اثاثي.pdf',
    description: 'تنظيم الإجراءات المالية والمحاسبية في الجمعية، بما يضمن الشفافية والرقابة الداخلية',
    date: 'أكتوبر 2025',
  },
  {
    id: 2,
    title: 'قرار تعيين مسؤول الالتزام',
    arabicTitle: 'قرار تعيين مسؤول الالتزام',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/Copy-of-قرار-تعيين-مؤول-الالتزام-جمعية-اثاثي.pdf',
    description: 'تعيين مسؤول متابعة الامتثال للأنظمة والسياسات الداخلية',
    date: 'أكتوبر 2025',
  },
  {
    id: 3,
    title: 'نظام الرقابة الداخلية',
    arabicTitle: 'نظام الرقابة الداخلية',
    fileUrl: 'https://athathy.sa/wp-content/uploads/2025/10/Copy-of-نظام-الرقابة-الداخلية-جمعية-اثاثي.pdf',
    description: 'إطار الرقابة الداخلية وآليات المراجعة والتدقيق',
    date: 'أكتوبر 2025',
  },
];

export default function RegulationsList({ searchTerm }) {
  const filteredRegulations = regulations.filter(reg =>
    searchTerm === '' || 
    reg.title.includes(searchTerm) || 
    reg.arabicTitle.includes(searchTerm)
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
    <div className="grid gap-6">
      {filteredRegulations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[rgb(var(--text-secondary))]">لا توجد لوائح تطابق بحثك</p>
        </div>
      ) : (
        filteredRegulations.map((regulation) => (
          <GlassCard key={regulation.id} className="p-6 hover:border-gold/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-8 h-8 text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-2">{regulation.title}</h3>
                <p className="text-[rgb(var(--text-secondary))] mb-4">{regulation.description}</p>
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <span className="text-sm text-[rgb(var(--text-secondary))] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gold/60" /> تاريخ الاعتماد: {regulation.date}
                  </span>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleView(regulation.fileUrl)}
                      className="px-4 py-2 rounded-lg border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      معاينة
                    </button>
                    <button
                      onClick={() => handleDownload(regulation.fileUrl, regulation.title)}
                      className="px-4 py-2 rounded-lg bg-gold/20 text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      تحميل PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        ))
      )}
    </div>
  );
}