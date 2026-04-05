const ChevronRightIcon = () => (
  <svg
    className="w-8 h-8 text-blue-300 group-hover:translate-x-2 transition-transform"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

export function HomeView({ onSelectHead }) {
  return (
    <main className="flex-grow p-6 flex flex-col justify-center space-y-4">
      <div className="grid grid-cols-1 gap-4">
        <button
          type="button"
          onClick={() => onSelectHead('head')}
          className="group bg-blue-600 p-8 rounded-3xl text-white flex items-center justify-between shadow-xl shadow-blue-100 hover:scale-[1.02] transition-transform text-left"
        >
          <div>
            <span className="text-3xl" role="img" aria-hidden>
              💆‍♂️
            </span>
            <h2 className="text-2xl font-bold mt-2">머리 / 목 / 어깨</h2>
            <p className="text-blue-100 text-sm mt-1">10가지 핵심 통증 패턴 정리</p>
          </div>
          <ChevronRightIcon />
        </button>
        <div className="bg-slate-100 p-8 rounded-3xl text-slate-400 flex items-center justify-center border-2 border-dashed border-slate-200">
          <p className="font-medium">기타 부위 업데이트 예정...</p>
        </div>
      </div>
    </main>
  );
}
