import { useEffect, useState } from 'react';
import { IMAGE_FALLBACK } from '../constants';

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export function GuideModal({ item, onClose }) {
  const [imgSrc, setImgSrc] = useState(item?.img ?? '');

  useEffect(() => {
    if (item) setImgSrc(item.img);
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm p-0 sm:p-4 transition-opacity opacity-100"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="relative bg-white p-2 border-b border-slate-100 flex-shrink-0">
          <img
            id="guide-modal-image"
            src={imgSrc}
            alt="진단 가이드"
            className="w-full h-auto rounded-xl"
            onError={() => setImgSrc(IMAGE_FALLBACK)}
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 backdrop-blur rounded-full p-2 text-slate-600 shadow-lg"
            aria-label="닫기"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar flex-grow">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
              원인 근육
            </span>
            <h2 id="guide-modal-title" className="text-lg font-bold text-slate-800">
              {item.muscle}
            </h2>
          </div>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">{item.symptom}</p>

          <div className="space-y-6">
            <section>
              <h3 className="flex items-center text-sm font-bold text-slate-800 mb-3 italic">
                <span className="bg-blue-600 w-1.5 h-1.5 rounded-full mr-2" />
                마사지 (Massage)
              </h3>
              <div className="bg-slate-50 rounded-2xl p-4 text-sm text-slate-600 leading-relaxed border border-slate-100">
                {item.massage}
              </div>
            </section>
            <section>
              <h3 className="flex items-center text-sm font-bold text-slate-800 mb-3 italic">
                <span className="bg-emerald-500 w-1.5 h-1.5 rounded-full mr-2" />
                스트레칭 (Stretching)
              </h3>
              <div className="bg-emerald-50 rounded-2xl p-4 text-sm text-emerald-700 leading-relaxed border border-emerald-100">
                {item.stretching}
              </div>
            </section>
          </div>
        </div>

        <div className="p-6 bg-white border-t border-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            다 확인했어요
          </button>
        </div>
      </div>
    </div>
  );
}
