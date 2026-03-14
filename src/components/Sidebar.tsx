import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import {
  Download, Palette, LayoutTemplate, ImageIcon, Trash2,
  CheckCircle2, FileText, Zap, Save, BookOpen,
} from 'lucide-react';
import { SavedCVsPanel } from './SavedCVsPanel';
import type { SavedCV } from '../hooks/useSavedCVs';

interface SidebarProps {
  template: string;
  setTemplate: (t: string) => void;
  primaryColor: string;
  setPrimaryColor: (c: string) => void;
  onImageUpload: (img: string | null) => void;
  profileImage: string | null;
  onExport: () => void;
  onOpenDocs: () => void;
  // Saves
  saves: SavedCV[];
  onSaveCV: (name: string) => void;
  onLoadCV: (save: SavedCV) => void;
  onDeleteCV: (id: string) => void;
  onRenameCV: (id: string, name: string) => void;
}

const TEMPLATES = [
  {
    id: 'minimalist',
    name: 'Executive',
    desc: 'Classic & ATS-optimized',
    preview: (
      <div className="w-full h-10 bg-white rounded border border-slate-200 flex flex-col justify-center px-2 gap-1 overflow-hidden">
        <div className="h-1.5 bg-slate-800 rounded-sm w-1/2" />
        <div className="h-px bg-slate-300 w-full" />
        <div className="h-1 bg-slate-200 rounded-sm w-3/4" />
      </div>
    ),
  },
  {
    id: 'modern',
    name: 'Modern Split',
    desc: 'Two-column sidebar design',
    preview: (
      <div className="w-full h-10 bg-white rounded border border-slate-200 flex overflow-hidden">
        <div className="w-5 bg-indigo-600" />
        <div className="flex-1 flex flex-col justify-center px-2 gap-1">
          <div className="h-1.5 bg-slate-800 rounded-sm w-2/3" />
          <div className="h-1 bg-slate-200 rounded-sm w-full" />
        </div>
      </div>
    ),
  },
  {
    id: 'creative',
    name: 'Creative Bold',
    desc: 'Standout design & color header',
    preview: (
      <div className="w-full h-10 bg-white rounded border border-slate-200 flex flex-col overflow-hidden">
        <div className="h-4 bg-indigo-600 flex items-center px-2">
          <div className="h-1.5 bg-white/60 rounded-sm w-1/2" />
        </div>
        <div className="flex-1 flex flex-col justify-center px-2 gap-0.5">
          <div className="h-1 bg-slate-200 rounded-sm w-3/4" />
          <div className="h-1 bg-slate-200 rounded-sm w-1/2" />
        </div>
      </div>
    ),
  },
];

const COLORS = [
  { hex: '#1e293b', name: 'Charcoal' },
  { hex: '#2563eb', name: 'Royal Blue' },
  { hex: '#0891b2', name: 'Ocean Teal' },
  { hex: '#059669', name: 'Forest' },
  { hex: '#7c3aed', name: 'Violet' },
  { hex: '#db2777', name: 'Rose' },
  { hex: '#ea580c', name: 'Amber' },
  { hex: '#854d0e', name: 'Bronze' },
];

type Panel = 'main' | 'saves';

export function Sidebar({
  template, setTemplate,
  primaryColor, setPrimaryColor,
  onImageUpload, profileImage,
  onExport, onOpenDocs,
  saves, onSaveCV, onLoadCV, onDeleteCV, onRenameCV,
}: SidebarProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const changeRef = useRef<HTMLInputElement>(null);
  const [panel, setPanel] = useState<Panel>('main');

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => onImageUpload(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // ─── Saves panel ─────────────────────────────────────────────────────────
  if (panel === 'saves') {
    return (
      <div className="flex flex-col h-full bg-white border-r border-slate-200 font-sans overflow-hidden">
        <SavedCVsPanel
          saves={saves}
          onSave={onSaveCV}
          onLoad={(save) => { onLoadCV(save); setPanel('main'); }}
          onDelete={onDeleteCV}
          onRename={onRenameCV}
          onClose={() => setPanel('main')}
        />
      </div>
    );
  }

  // ─── Main panel ───────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 font-sans overflow-hidden">

      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
            <FileText size={15} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight tracking-tight">ProCV Builder</h1>
            <p className="text-[11px] text-slate-400 font-medium">ATS-optimized resume generator</p>
          </div>
        </div>

        {/* Quick-action pills */}
        <div className="flex gap-2 mt-3">
          <button
            id="open-saves-btn"
            onClick={() => setPanel('saves')}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 text-[11px] font-semibold transition-all duration-200 group"
          >
            <Save size={11} className="group-hover:text-indigo-500 transition-colors" />
            Saves
            {saves.length > 0 && (
              <span className="bg-indigo-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                {saves.length}
              </span>
            )}
          </button>
          <button
            id="open-docs-btn"
            onClick={onOpenDocs}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 text-[11px] font-semibold transition-all duration-200 group"
          >
            <BookOpen size={11} className="group-hover:text-indigo-500 transition-colors" />
            Docs
          </button>
        </div>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-7 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">

        {/* Templates */}
        <section>
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-3 flex items-center gap-1.5">
            <LayoutTemplate size={12} className="text-indigo-400" />
            Template
          </h2>
          <div className="space-y-2">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`w-full text-left p-3 rounded-xl transition-all duration-200 group border ${
                  template === t.id
                    ? 'bg-indigo-50 border-indigo-300 ring-1 ring-indigo-500/20'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-1/3 shrink-0">
                    {t.preview}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-[13px] font-semibold truncate ${template === t.id ? 'text-indigo-800' : 'text-slate-700'}`}>
                        {t.name}
                      </span>
                      {template === t.id && <CheckCircle2 size={14} className="text-indigo-500 shrink-0 ml-1" />}
                    </div>
                    <span className="text-[11px] text-slate-400 leading-tight block mt-0.5">{t.desc}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Colors */}
        <section>
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-3 flex items-center gap-1.5">
            <Palette size={12} className="text-indigo-400" />
            Accent Color
          </h2>
          <div className="grid grid-cols-4 gap-2.5">
            {COLORS.map((c) => (
              <button
                key={c.hex}
                title={c.name}
                onClick={() => setPrimaryColor(c.hex)}
                className={`relative aspect-square rounded-lg transition-all duration-200 flex items-center justify-center shadow-sm ${
                  primaryColor === c.hex
                    ? 'scale-110 ring-2 ring-offset-2 ring-slate-400'
                    : 'hover:scale-105 border border-black/10'
                }`}
                style={{ backgroundColor: c.hex }}
              >
                {primaryColor === c.hex && (
                  <CheckCircle2 size={15} className="text-white drop-shadow" />
                )}
              </button>
            ))}
          </div>
          {/* Custom color input */}
          <div className="mt-3 flex items-center gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={e => setPrimaryColor(e.target.value)}
              className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200 p-0.5 bg-white"
              title="Custom color"
            />
            <span className="text-xs text-slate-400 font-mono">{primaryColor}</span>
            <span className="text-[11px] text-slate-400 ml-auto">Custom</span>
          </div>
        </section>

        {/* Image Upload */}
        <section className="pb-2">
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-3 flex items-center gap-1.5">
            <ImageIcon size={12} className="text-indigo-400" />
            Profile Photo
          </h2>

          {!profileImage ? (
            <label className="flex flex-col items-center justify-center w-full py-6 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 hover:border-indigo-300 transition-all duration-200 group">
              <ImageIcon size={22} className="mb-2 text-slate-300 group-hover:text-indigo-400 transition-colors" />
              <span className="text-[13px] font-semibold text-slate-500 group-hover:text-indigo-600">Click to upload</span>
              <span className="text-[11px] text-slate-300 mt-0.5">JPEG, PNG or WEBP</span>
              <input ref={fileRef} type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          ) : (
            <div className="relative group rounded-xl overflow-hidden border border-slate-200">
              <img src={profileImage} alt="Profile" className="w-full h-32 object-cover object-center" />
              <div className="absolute inset-0 bg-slate-900/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <label className="bg-white text-slate-900 text-xs font-bold py-1.5 px-4 rounded-full cursor-pointer hover:bg-slate-100 shadow-md transition-colors">
                  Change
                  <input ref={changeRef} type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
                <button
                  onClick={() => onImageUpload(null)}
                  className="text-white/80 text-xs font-medium hover:text-red-300 transition-colors flex items-center gap-1"
                >
                  <Trash2 size={12} /> Remove
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-4 border-t border-slate-100 shrink-0 space-y-2">
        {/* Export */}
        <button
          onClick={onExport}
          id="export-pdf-btn"
          className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl font-semibold text-sm text-white shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}cc)` }}
        >
          <Download size={16} />
          Export PDF
        </button>

        {/* Save shortcut */}
        <button
          onClick={() => setPanel('saves')}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl font-semibold text-[12px] text-slate-600 border border-slate-200 bg-slate-50 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200"
        >
          <Save size={13} />
          Save / Load CV
        </button>

        <div className="flex items-center gap-1.5 mt-1 justify-center">
          <Zap size={10} className="text-slate-300" />
          <p className="text-[10px] text-slate-400 text-center">Generates a perfect A4 PDF, no install needed</p>
        </div>
      </div>
    </div>
  );
}
