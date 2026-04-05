import { useState } from 'react';
import { IMAGE_FALLBACK } from '../constants';

export function GuideCard({ item, onOpen }) {
  const [src, setSrc] = useState(item.img);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all cursor-pointer active:scale-95 text-left w-full"
    >
      <div className="h-48 overflow-hidden bg-slate-200">
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover"
          onError={() => setSrc(IMAGE_FALLBACK)}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">
            Guide #{item.id}
          </span>
          <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded-full">
            {item.muscle}
          </span>
        </div>
        <h3 className="text-lg font-bold text-slate-800 mt-1">{item.title}</h3>
      </div>
    </button>
  );
}
