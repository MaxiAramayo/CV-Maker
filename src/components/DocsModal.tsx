import { useState } from 'react';
import { X, BookOpen, FileText, Layers, Zap, ChevronRight, Copy, Check } from 'lucide-react';

interface DocsModalProps {
  onClose: () => void;
}

type Tab = 'structure' | 'templates' | 'ats' | 'reference';

const TABS: { id: Tab; label: string; icon: typeof BookOpen }[] = [
  { id: 'structure', label: 'Markdown Structure', icon: FileText },
  { id: 'templates', label: 'Templates Guide', icon: Layers },
  { id: 'ats', label: 'ATS Tips', icon: Zap },
  { id: 'reference', label: 'Quick Reference', icon: BookOpen },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative group rounded-xl overflow-hidden border border-slate-700 mt-2 mb-4">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">markdown</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-white transition-colors"
        >
          {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="bg-[#1a1f2e] text-[12px] font-mono text-slate-300 p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap">
        {code}
      </pre>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
        <ChevronRight size={14} className="text-indigo-500" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-[13px] text-slate-600 leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
      <span>{text}</span>
    </li>
  );
}

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${color}`}>
      {children}
    </span>
  );
}

// ─── Tab Content ──────────────────────────────────────────────────────────────

function StructureTab() {
  return (
    <div>
      <div className="mb-5 p-4 rounded-xl bg-indigo-50 border border-indigo-100">
        <p className="text-[13px] text-indigo-700 leading-relaxed">
          ProCV Builder reads <strong>standard Markdown</strong> and converts it into a professional resume.
          The structure is key — the parser relies on specific heading levels to identify each section.
        </p>
      </div>

      <Section title="Name & Title (Line 1 & 2)">
        <p className="text-[13px] text-slate-500 mb-1">Use <code className="bg-slate-100 px-1 rounded text-indigo-600"># H1</code> for your name and <strong>bold text</strong> on the next line for your title.</p>
        <CodeBlock code={`# Jane Doe\n**Senior Full Stack Engineer**`} />
      </Section>

      <Section title="Contact Info (Line 3)">
        <p className="text-[13px] text-slate-500 mb-1">Put all contact details on a single line, separated by <code className="bg-slate-100 px-1 rounded text-indigo-600">|</code>. These will be parsed into a compact header row.</p>
        <CodeBlock code={`jane@email.com | +1 555 123-4567 | linkedin.com/in/jane | github.com/jane | New York, NY`} />
        <ul className="space-y-1 mt-2">
          <Tip text="Order matters: email → phone → LinkedIn → GitHub → location is the recommended order." />
          <Tip text="You can include as many or as few fields as you want." />
          <Tip text="URLs will be automatically rendered as links in the PDF." />
        </ul>
      </Section>

      <Section title="Sections (## H2)">
        <p className="text-[13px] text-slate-500 mb-1">Every major CV section starts with a <code className="bg-slate-100 px-1 rounded text-indigo-600">##</code> heading. Recognized section names get special treatment:</p>
        <CodeBlock code={`## Professional Summary\n## Experience\n## Education\n## Skills\n## Certifications\n## Projects\n## Languages`} />
        <ul className="space-y-1">
          <Tip text="You can use any section name — unrecognized ones will still render correctly." />
          <Tip text="Section order in the Markdown determines the order in the CV." />
        </ul>
      </Section>

      <Section title="Experience & Education Items (### H3)">
        <p className="text-[13px] text-slate-500 mb-1">Each job or degree uses a <code className="bg-slate-100 px-1 rounded text-indigo-600">###</code> heading followed by a metadata line with <code className="bg-slate-100 px-1 rounded text-indigo-600">**Company**</code>, dates in <code className="bg-slate-100 px-1 rounded text-indigo-600">*italics*</code>, and optional location.</p>
        <CodeBlock code={`### Job Title\n**Company Name** | *Jan 2022 – Present* | Remote\n- Achievement or responsibility\n- Another achievement with metrics`} />
        <CodeBlock code={`### B.S. Computer Science\n**University Name** | *May 2020*\nGPA: 3.9/4.0 — Dean's List`} />
      </Section>

      <Section title="Skills Section">
        <p className="text-[13px] text-slate-500 mb-1">Skills render best as a bullet list with <strong>bold category</strong> labels:</p>
        <CodeBlock code={`## Skills\n- **Languages:** TypeScript, Python, SQL\n- **Frontend:** React, Next.js, Tailwind CSS\n- **Backend:** Node.js, PostgreSQL, Redis\n- **Tools:** Docker, GitHub Actions, AWS`} />
      </Section>

      <Section title="Complete Minimal Example">
        <CodeBlock code={`# Your Name\n**Your Job Title**\nyou@email.com | +1 555 0000 | linkedin.com/in/you\n\n## Professional Summary\nA short paragraph about yourself.\n\n## Experience\n\n### Senior Developer\n**ACME Inc.** | *2021 – Present* | Remote\n- Built X that resulted in Y.\n- Reduced Z by 40%.\n\n## Skills\n- **Languages:** TypeScript, Python\n- **Tools:** Docker, Git`} />
      </Section>
    </div>
  );
}

function TemplatesTab() {
  return (
    <div>
      <div className="space-y-5">
        {/* Executive */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex flex-col justify-center px-2 gap-1 overflow-hidden shadow-sm shrink-0">
              <div className="h-1.5 bg-slate-800 rounded-sm w-1/2" />
              <div className="h-px bg-slate-300 w-full" />
              <div className="h-1 bg-slate-200 rounded-sm w-3/4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-800">Executive</h4>
                <Badge color="bg-emerald-100 text-emerald-700">ATS Friendly</Badge>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Traditional single-column layout</p>
            </div>
          </div>
          <ul className="space-y-1.5">
            <Tip text="Best for: Corporate roles, traditional industries, Applicant Tracking Systems." />
            <Tip text="Clean typography with a horizontal accent line under the name." />
            <Tip text="Profile photo appears in the top-right corner when uploaded." />
            <Tip text="Sections stack vertically — all content is equally prominent." />
            <Tip text="Recommended for: Finance, Law, Consulting, Government roles." />
          </ul>
        </div>

        {/* Modern Split */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex overflow-hidden shadow-sm shrink-0">
              <div className="w-3 bg-indigo-600" />
              <div className="flex-1 flex flex-col justify-center px-1.5 gap-1">
                <div className="h-1.5 bg-slate-800 rounded-sm w-2/3" />
                <div className="h-1 bg-slate-200 rounded-sm w-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-800">Modern Split</h4>
                <Badge color="bg-indigo-100 text-indigo-700">Two-Column</Badge>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Sidebar + main content layout</p>
            </div>
          </div>
          <ul className="space-y-1.5">
            <Tip text="Best for: Tech, Design, Product roles where visual polish matters." />
            <Tip text="Colored sidebar (accent color) contains: photo, contact, skills, certifications." />
            <Tip text="Main column contains: summary, experience, education, projects." />
            <Tip text="The accent color you choose becomes the sidebar background." />
            <Tip text="Tip: Use a medium-tone color (not too light, not too dark) for best contrast." />
          </ul>
        </div>

        {/* Creative Bold */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex flex-col overflow-hidden shadow-sm shrink-0">
              <div className="h-3.5 bg-indigo-600 flex items-center px-1.5">
                <div className="h-1 bg-white/60 rounded-sm w-1/2" />
              </div>
              <div className="flex-1 flex flex-col justify-center px-1.5 gap-0.5">
                <div className="h-1 bg-slate-200 rounded-sm w-3/4" />
                <div className="h-1 bg-slate-200 rounded-sm w-1/2" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-800">Creative Bold</h4>
                <Badge color="bg-violet-100 text-violet-700">Standout</Badge>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Full-width color header</p>
            </div>
          </div>
          <ul className="space-y-1.5">
            <Tip text="Best for: Creative fields — Design, Marketing, Media, Startups." />
            <Tip text="Full-width colored header band with your name, title and photo." />
            <Tip text="Two-column body for Skills / Certifications (left) and Experience (right)." />
            <Tip text="High visual impact — perfect for standing out in creative industries." />
            <Tip text="Caution: Some ATS systems may not parse colored sections correctly." />
          </ul>
        </div>
      </div>
    </div>
  );
}

function ATSTab() {
  return (
    <div>
      <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-100">
        <p className="text-[13px] text-amber-700 leading-relaxed">
          <strong>ATS (Applicant Tracking System)</strong> is software used by companies to filter resumes before a human reads them.
          Follow these tips to maximize your chances of passing the filter.
        </p>
      </div>

      <Section title="Use Standard Section Names">
        <ul className="space-y-2">
          <Tip text='Use exact names like "Experience", "Education", "Skills" — ATS parsers look for these keywords.' />
          <Tip text={"Avoid creative section names like \"My Story\" or \"What I've Built\" — they confuse parsers."} />
          <Tip text='Certifications and Courses should be in a dedicated "Certifications" section, not buried in Summary.' />
        </ul>
      </Section>

      <Section title="Keywords & Job Description Matching">
        <ul className="space-y-2">
          <Tip text={"Mirror the exact language from the job posting. If they say \"Node.js\" don't write \"NodeJS\"."} />
          <Tip text="Include both acronyms and full names where possible: 'AWS (Amazon Web Services)'." />
          <Tip text="Add relevant keywords to your Skills section — this is heavily weighted by ATS parsers." />
          <Tip text="Don't stuff keywords artificially — place them naturally in context (achievements, descriptions)." />
        </ul>
      </Section>

      <Section title="Format Tips for ATS Compatibility">
        <ul className="space-y-2">
          <Tip text="Keep bullet points concise — 1-2 lines each. Lead with action verbs (Built, Led, Reduced, Designed)." />
          <Tip text="Use dates in a consistent format: Jan 2021 – Present or 2021 – 2024." />
          <Tip text="Avoid tables, images, or complex formatting for ATS-targeted applications." />
          <Tip text="The Executive template is the most ATS-safe. Modern Split and Creative Bold are better for human readers." />
        </ul>
      </Section>

      <Section title="Content Best Practices">
        <ul className="space-y-2">
          <Tip text="Quantify achievements wherever possible: 'Reduced load time by 40%' beats 'improved performance'." />
          <Tip text="Keep your Professional Summary to 2-4 sentences focused on your key value proposition." />
          <Tip text="List only the last 10-15 years of experience unless older work is directly relevant." />
          <Tip text="Include your LinkedIn URL — many ATS systems check for a LinkedIn presence." />
        </ul>
      </Section>

      <Section title="PDF Export Tips">
        <ul className="space-y-2">
          <Tip text='Use the "Export PDF" button — it generates a print-quality A4 PDF with all colors preserved.' />
          <Tip text="When the print dialog opens, check 'Print backgrounds' for colored templates to render correctly." />
          <Tip text="Save as PDF (not print to paper) and upload that PDF file to job applications." />
        </ul>
      </Section>
    </div>
  );
}

function ReferenceTab() {
  return (
    <div>
      <Section title="Heading Levels">
        <div className="overflow-hidden rounded-xl border border-slate-200">
          {[
            { syntax: '# Name', meaning: 'Your full name (H1) — appears once at the top' },
            { syntax: '## Section', meaning: 'Major section header (Experience, Skills, etc.)' },
            { syntax: '### Job Title', meaning: 'Individual experience/education entry title' },
          ].map((row, i) => (
            <div key={i} className={`flex items-center gap-4 px-4 py-3 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
              <code className="text-[12px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-mono w-28 shrink-0">{row.syntax}</code>
              <span className="text-[12px] text-slate-600">{row.meaning}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Inline Formatting">
        <div className="overflow-hidden rounded-xl border border-slate-200">
          {[
            { syntax: '**bold**', meaning: 'Bold text — use for company names, category labels', result: 'bold' },
            { syntax: '*italic*', meaning: 'Italic text — use for dates and locations', result: 'italic' },
            { syntax: '`code`', meaning: 'Inline code — use for tech names if desired', result: 'code' },
          ].map((row, i) => (
            <div key={i} className={`flex items-center gap-4 px-4 py-3 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
              <code className="text-[12px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-mono w-28 shrink-0">{row.syntax}</code>
              <span className="text-[12px] text-slate-600 flex-1">{row.meaning}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="List Format">
        <CodeBlock code={`- First bullet point\n- Second bullet point\n  - Nested point (indented with 2 spaces)`} />
      </Section>

      <Section title="Metadata Line Pattern (Experience)">
        <CodeBlock code={`**Company Name** | *Start – End* | Location`} />
        <p className="text-[12px] text-slate-400 mt-1">The <code className="bg-slate-100 px-1 rounded">|</code> pipe character separates the three parts. All three are optional.</p>
      </Section>

      <Section title="Full Template Skeleton">
        <CodeBlock code={`# Full Name\n**Job Title**\nemail@example.com | Phone | LinkedIn | GitHub | City\n\n## Professional Summary\nYour 2-3 sentence value statement.\n\n## Experience\n\n### Most Recent Role\n**Company** | *2022 – Present* | Location\n- Achievement 1\n- Achievement 2\n\n### Previous Role\n**Company** | *2019 – 2022* | Location\n- Achievement 1\n\n## Education\n\n### Degree Name\n**University** | *Year*\nHonors or GPA if notable\n\n## Skills\n- **Category:** Item 1, Item 2, Item 3\n\n## Certifications\n- Certification Name (Year)`} />
      </Section>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────

export function DocsModal({ onClose }: DocsModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('structure');

  const TabContent = {
    structure: <StructureTab />,
    templates: <TemplatesTab />,
    ats: <ATSTab />,
    reference: <ReferenceTab />,
  }[activeTab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Documentation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-2xl h-[85vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
              <BookOpen size={15} className="text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">Documentation</h2>
              <p className="text-[11px] text-slate-400">How to build the perfect CV</p>
            </div>
          </div>
          <button
            onClick={onClose}
            id="docs-close-btn"
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-slate-100 px-4 pt-2 gap-1 shrink-0 bg-slate-50/50 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold rounded-t-lg whitespace-nowrap transition-all relative ${
                activeTab === id
                  ? 'text-indigo-700 bg-white border border-b-white border-slate-200 -mb-px'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/60'
              }`}
            >
              <Icon size={11} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          {TabContent}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/50 shrink-0">
          <p className="text-[11px] text-slate-400 text-center">
            ProCV Builder · ATS-optimized resume generator · <span className="text-indigo-400">Markdown-powered</span>
          </p>
        </div>
      </div>
    </div>
  );
}
