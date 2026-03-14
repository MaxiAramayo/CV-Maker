interface MarkdownEditorProps {
  value: string;
  onChange: (val: string) => void;
}

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <div className="w-full h-full flex bg-[#1e1e1e] relative">
      {/* Line numbers */}
      <div
        className="select-none text-right pr-3 pl-3 pt-4 text-[13px] font-mono leading-6 text-[#495562] shrink-0 w-10 overflow-hidden"
        aria-hidden="true"
      >
        {value.split('\n').map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      {/* Editor textarea */}
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        className="flex-1 h-full resize-none bg-transparent text-[#d4d4d4] text-[13px] font-mono leading-6 pt-4 pr-4 pb-10 outline-none custom-scrollbar selection:bg-indigo-500/30"
        style={{ caretColor: '#c6c6c6', fontVariantLigatures: 'none' }}
        placeholder="# Your Name&#10;Write your resume in Markdown..."
      />
    </div>
  );
}
