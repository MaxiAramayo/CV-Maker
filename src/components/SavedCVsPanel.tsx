import { useState } from 'react';
import { Save, FolderOpen, Trash2, X, Check, Pencil, Clock, PlusCircle, AlertCircle } from 'lucide-react';
import type { SavedCV } from '../hooks/useSavedCVs';

interface SavedCVsPanelProps {
  saves: SavedCV[];
  onSave: (name: string) => void;
  onLoad: (save: SavedCV) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onClose: () => void;
}

function timeAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return 'Yesterday';
  return `${days}d ago`;
}

export function SavedCVsPanel({ saves, onSave, onLoad, onDelete, onRename, onClose }: SavedCVsPanelProps) {
  const [newName, setNewName] = useState('');
  const [savingNew, setSavingNew] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSave = () => {
    onSave(newName || 'My CV');
    setNewName('');
    setSavingNew(false);
  };

  const startRename = (save: SavedCV) => {
    setRenamingId(save.id);
    setRenameValue(save.name);
  };

  const commitRename = () => {
    if (renamingId) {
      onRename(renamingId, renameValue);
      setRenamingId(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
            <Save size={13} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 leading-tight">Saved CVs</h2>
            <p className="text-[10px] text-slate-400">{saves.length} save{saves.length !== 1 ? 's' : ''} stored locally</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X size={15} />
        </button>
      </div>

      {/* Scrollable saves list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        {saves.length === 0 && !savingNew && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
              <FolderOpen size={22} className="text-slate-300" />
            </div>
            <p className="text-sm font-semibold text-slate-400">No saves yet</p>
            <p className="text-[11px] text-slate-300 mt-1">Click "Save Current CV" to get started</p>
          </div>
        )}

        {saves.map(save => (
          <div
            key={save.id}
            className="group relative rounded-xl border border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm transition-all duration-200 overflow-hidden"
          >
            {/* Color accent bar from saved primary color */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl"
              style={{ backgroundColor: save.primaryColor }}
            />

            <div className="pl-4 pr-3 py-3">
              {renamingId === save.id ? (
                <div className="flex items-center gap-2">
                  <input
                    autoFocus
                    value={renameValue}
                    onChange={e => setRenameValue(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') setRenamingId(null); }}
                    className="flex-1 text-sm font-semibold text-slate-800 border-b border-indigo-400 outline-none bg-transparent pb-0.5"
                  />
                  <button onClick={commitRename} className="text-emerald-500 hover:text-emerald-700 transition-colors">
                    <Check size={15} />
                  </button>
                  <button onClick={() => setRenamingId(null)} className="text-slate-300 hover:text-slate-500 transition-colors">
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-slate-800 truncate leading-tight">{save.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock size={9} className="text-slate-300 shrink-0" />
                      <span className="text-[10px] text-slate-400">{timeAgo(save.savedAt)}</span>
                      <span className="text-[10px] text-slate-300 mx-1">·</span>
                      <span className="text-[10px] text-slate-400 capitalize">{save.template}</span>
                    </div>
                  </div>
                  {/* Actions — always visible on mobile, visible on hover on desktop */}
                  <div className="flex items-center gap-1 shrink-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startRename(save)}
                      title="Rename"
                      className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                    >
                      <Pencil size={11} />
                    </button>
                    <button
                      onClick={() => setConfirmDeleteId(save.id)}
                      title="Delete"
                      className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
              )}

              {/* Delete confirm */}
              {confirmDeleteId === save.id && (
                <div className="mt-2 flex items-center gap-2 p-2 rounded-lg bg-red-50 border border-red-100">
                  <AlertCircle size={12} className="text-red-400 shrink-0" />
                  <span className="text-[11px] text-red-600 flex-1">Delete this save?</span>
                  <button
                    onClick={() => { onDelete(save.id); setConfirmDeleteId(null); }}
                    className="text-[11px] font-bold text-red-600 hover:text-red-800 transition-colors"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(null)}
                    className="text-[11px] text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    No
                  </button>
                </div>
              )}

              {/* Load button */}
              {renamingId !== save.id && confirmDeleteId !== save.id && (
                <button
                  onClick={() => onLoad(save)}
                  className="mt-2 w-full py-1.5 rounded-lg text-[11px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 hover:border-indigo-300 transition-all flex items-center justify-center gap-1.5"
                >
                  <FolderOpen size={11} />
                  Load this CV
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Save current CV */}
      <div className="px-4 pb-4 pt-3 border-t border-slate-100 shrink-0">
        {savingNew ? (
          <div className="space-y-2">
            <input
              autoFocus
              value={newName}
              onChange={e => setNewName(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setSavingNew(false); }}
              placeholder="Name this save..."
              className="w-full px-3 py-2 text-[13px] rounded-xl border border-indigo-300 outline-none ring-2 ring-indigo-100 text-slate-800 placeholder:text-slate-300 bg-white"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex-1 py-2 rounded-xl text-[12px] font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <Save size={12} />
                Save
              </button>
              <button
                onClick={() => setSavingNew(false)}
                className="px-4 py-2 rounded-xl text-[12px] font-semibold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setSavingNew(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <PlusCircle size={14} />
            Save Current CV
          </button>
        )}
      </div>
    </div>
  );
}
