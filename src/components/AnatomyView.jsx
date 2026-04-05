import { GuideCard } from './GuideCard';

const BackIcon = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export function AnatomyView({ guides, onBack, onOpenGuide }) {
  return (
    <main className="flex-grow p-4 overflow-y-auto custom-scrollbar bg-slate-50">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 text-slate-400 font-bold flex items-center text-sm hover:text-slate-600"
      >
        <BackIcon />
        홈으로 돌아가기
      </button>

      <div className="grid grid-cols-1 gap-4 pb-10">
        {guides.map((item) => (
          <GuideCard key={item.id} item={item} onOpen={onOpenGuide} />
        ))}
      </div>
    </main>
  );
}
