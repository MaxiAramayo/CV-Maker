import { useState, type ReactNode } from 'react';
import { Edit2, Eye, Settings2 } from 'lucide-react';

interface LayoutProps {
  sidebar: ReactNode;
  editor: ReactNode;
  preview: ReactNode;
}

type Tab = 'settings' | 'editor' | 'preview';

const tabs: { id: Tab; label: string; Icon: typeof Settings2 }[] = [
  { id: 'settings', label: 'Settings', Icon: Settings2 },
  { id: 'editor', label: 'Editor', Icon: Edit2 },
  { id: 'preview', label: 'Preview', Icon: Eye },
];

export function Layout({ sidebar, editor, preview }: LayoutProps) {
  const [activeTab, setActiveTab] = useState<Tab>('settings');

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden font-sans bg-[#0f1117]">
      
      {/* ===== DESKTOP: 3-column layout ===== */}
      <div className="hidden md:flex h-full w-full overflow-hidden">
        
        {/* Column 1: Settings Sidebar */}
        <aside className="w-[290px] shrink-0 h-full overflow-hidden bg-white border-r border-slate-200 shadow-xl no-print z-20">
          {sidebar}
        </aside>

        {/* Column 2: Markdown Editor */}
        <div className="w-[400px] lg:w-[480px] xl:w-[540px] shrink-0 h-full overflow-hidden bg-[#1e1e1e] border-r border-[#333] no-print">
          {/* Editor Header */}
          <div className="h-9 bg-[#252526] border-b border-[#3c3c3c] flex items-center px-4 gap-3 shrink-0">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></div>
            </div>
            <span className="text-[11px] text-slate-500 font-medium font-mono ml-2">resume.md</span>
          </div>
          <div className="h-[calc(100%-36px)] overflow-hidden">
            {editor}
          </div>
        </div>

        {/* Column 3: CV Preview */}
        <div className="flex-1 h-full overflow-y-auto bg-[#0f1117] relative">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />
          
          <div className="relative z-10 flex justify-center py-10 px-6 min-h-full">
            {/* Glow behind the paper */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[210mm] h-[297mm] bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative">
              {preview}
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE: Tabbed layout ===== */}
      <div className="flex md:hidden flex-col h-full w-full overflow-hidden">
        
        {/* Mobile header */}
        <div className="flex items-center justify-between bg-[#0f1117] border-b border-white/10 px-4 py-2.5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Edit2 size={10} className="text-white" />
            </div>
            <span className="font-bold text-white text-sm tracking-tight">ProCV</span>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex bg-[#0f1117] border-b border-white/10 shrink-0">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all relative ${
                activeTab === id ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon size={13} />
              {label}
              {activeTab === id && (
                <div className="absolute bottom-0 inset-x-3 h-0.5 bg-indigo-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-hidden relative">
          {/* Settings tab */}
          <div className={`absolute inset-0 transition-opacity duration-300 bg-white overflow-y-auto ${activeTab === 'settings' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            {sidebar}
          </div>
          {/* Editor tab */}
          <div className={`absolute inset-0 transition-opacity duration-300 bg-[#1e1e1e] ${activeTab === 'editor' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            {editor}
          </div>
          {/* Preview tab */}
          <div className={`absolute inset-0 transition-opacity duration-300 bg-[#0f1117] overflow-y-auto ${activeTab === 'preview' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="flex justify-center p-4 min-h-full">
              {preview}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
