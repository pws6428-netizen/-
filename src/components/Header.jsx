export function Header({ title, description }) {
  return (
    <header className="p-6 text-center border-b border-slate-100 bg-white sticky top-0 z-20">
      <h1 className="text-xl font-extrabold text-slate-800 transition-all">{title}</h1>
      <p className="text-slate-400 text-xs mt-1">{description}</p>
    </header>
  );
}
