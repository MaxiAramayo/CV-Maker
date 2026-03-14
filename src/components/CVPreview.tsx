import React from 'react';
import ReactMarkdown from 'react-markdown';

interface CVPreviewProps {
  markdown: string;
  template: string;
  primaryColor: string;
  profileImage: string | null;
}

// ─────────────────────────────────────────────
// Shared helper: parse H1 (name) + first p (role/contact)
// ─────────────────────────────────────────────
function parseHeader(markdown: string) {
  const h1Match = markdown.match(/^# (.+)/m);
  const name = h1Match ? h1Match[1].trim() : '';
  const withoutH1 = h1Match ? markdown.replace(h1Match[0], '') : markdown;
  return { name, restMarkdown: withoutH1 };
}

// ─────────────────────────────────────────────
// TEMPLATE 1: EXECUTIVE MINIMALIST
// ─────────────────────────────────────────────
function MinimalistTemplate({ markdown, primaryColor, profileImage }: { markdown: string; primaryColor: string; profileImage: string | null }) {
  let isFirstP = true;
  let isFirstH2 = true;

  const components: any = {
    h1: ({ node, ...props }: any) => (
      <div className="flex items-start justify-between pb-4 mb-1" style={{ borderBottom: `2.5px solid ${primaryColor}` }}>
        <div>
          <h1
            className="text-[28px] font-black tracking-tight text-slate-900 uppercase leading-none mb-0"
            {...props}
          />
        </div>
        {profileImage && (
          <img
            src={profileImage}
            alt="Profile"
            className="w-20 h-20 rounded-lg object-cover shrink-0 ml-4"
            style={{ border: `3px solid ${primaryColor}` }}
          />
        )}
      </div>
    ),
    h2: ({ node, ...props }: any) => {
      const isFirst = isFirstH2;
      isFirstH2 = false;
      return (
        <h2
          className="text-[11px] font-bold uppercase tracking-[0.15em] mt-5 mb-2 pb-1 text-slate-500"
          style={{ borderBottom: `1px solid #e2e8f0`, ...(isFirst ? { marginTop: '14px' } : {}) }}
          {...props}
        />
      );
    },
    h3: ({ node, ...props }: any) => (
      <h3 className="text-[13.5px] font-bold mt-3 mb-0 text-slate-900" {...props} />
    ),
    p: ({ node, children, ...props }: any) => {
      if (isFirstP) {
        isFirstP = false;
        return (
          <p className="text-[12px] text-slate-500 font-medium mb-3 mt-1 leading-relaxed" {...props}>
            {children}
          </p>
        );
      }
      return <p className="text-[13px] leading-relaxed text-slate-700 mb-2" {...props}>{children}</p>;
    },
    ul: ({ node, ...props }: any) => (
      <ul className="mb-3 pl-4 space-y-0.5" style={{ listStyleType: 'disc' }} {...props} />
    ),
    li: ({ node, ...props }: any) => (
      <li className="text-[13px] text-slate-700 leading-snug" style={{ paddingLeft: '2px' }} {...props} />
    ),
    strong: ({ node, ...props }: any) => <strong className="font-semibold text-slate-800" {...props} />,
    em: ({ node, ...props }: any) => <em className="text-slate-500 not-italic text-[12px]" {...props} />,
    a: ({ node, ...props }: any) => (
      <a className="font-medium" style={{ color: primaryColor }} {...props} />
    ),
    hr: () => <hr className="my-4 border-slate-200" />,
  };

  return (
    <div className="w-full h-full" style={{ padding: '14mm 16mm' }}>
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}

// ─────────────────────────────────────────────
// TEMPLATE 2: MODERN SPLIT (sidebar + main)
// ─────────────────────────────────────────────
// SVG icons as inline React components (so they work in the print popup too)
const LinkedInIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,12 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.0 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const WebIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);

// Bare domain pattern: looks like a URL but missing https://
const bareDomainRe = /^(?:www\.)?[\w-]+\.[a-z]{2,}(?:\/\S*)?$/i;

// Parse the contact line into individual items with icon detection
function parseContactItems(contactLine: string) {
  // Strip markdown bold/italic wrappers from the entire line first
  const cleaned = contactLine.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1');
  const parts = cleaned.split(/\s*\|\s*/).map(s => s.trim()).filter(Boolean);
  return parts.map(part => {
    // Check if it's a markdown link [text](url) or a bare/full URL
    const mdLink = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
    let url: string | null = null;
    let text = mdLink ? mdLink[1] : part;
    if (mdLink) {
      url = mdLink[2];
    } else if (part.startsWith('http://') || part.startsWith('https://')) {
      url = part;
    } else if (bareDomainRe.test(part) && !part.includes('@')) {
      // Bare domain like linkedin.com/in/user or github.com/user
      url = `https://${part}`;
    }
    const href = url || (part.includes('@') ? `mailto:${part}` : null);

    let Icon: () => React.ReactElement = WebIcon;
    if (text.toLowerCase().includes('linkedin') || url?.includes('linkedin')) Icon = LinkedInIcon;
    else if (text.toLowerCase().includes('github') || url?.includes('github')) Icon = GitHubIcon;
    else if (part.includes('@') || href?.startsWith('mailto')) Icon = EmailIcon;
    else if (/^\+?[\d\s()\-]+$/.test(part)) Icon = PhoneIcon;
    else if (part.match(/^[A-Z][a-z]+(,\s*[A-Z]{2})?$/) || part.includes(',')) Icon = LocationIcon;

    return { text, href, Icon };
  });
}

function ModernTemplate({ markdown, primaryColor, profileImage }: { markdown: string; primaryColor: string; profileImage: string | null }) {
  const { name, restMarkdown } = parseHeader(markdown);
  let isFirstH2 = true;

  // Check if the first line after H1 is a bold-only subtitle (job title)
  // e.g. **Senior Full Stack Engineer**
  const subtitleMatch = restMarkdown.match(/^\s*\*\*([^*\n]+)\*\*\s*\n/);
  const subtitle = subtitleMatch ? subtitleMatch[1].trim() : '';
  const afterSubtitle = subtitleMatch ? restMarkdown.slice(restMarkdown.indexOf(subtitleMatch[0]) + subtitleMatch[0].length) : restMarkdown;

  // Extract contact line (first non-empty paragraph after the optional subtitle)
  const firstPMatch = afterSubtitle.match(/^([^\n#][^\n]*)\n/m);
  const contactLine = firstPMatch ? firstPMatch[1] : '';
  const afterContact = firstPMatch ? afterSubtitle.slice(afterSubtitle.indexOf(firstPMatch[0]) + firstPMatch[0].length) : afterSubtitle;
  const contactItems = parseContactItems(contactLine);

  // Split sections into sidebar vs main
  const sidebarKeywords = /^## (Skills|Education|Languages|Certifications|Certificates|Interests|About)/im;
  const sections = afterContact.split(/^(?=## )/m);
  const sidebarSections: string[] = [];
  const mainSections: string[] = [];

  sections.forEach(sec => {
    if (sidebarKeywords.test(sec)) {
      sidebarSections.push(sec);
    } else {
      mainSections.push(sec);
    }
  });

  const sidebarMd = sidebarSections.join('\n');
  const mainMd = mainSections.join('\n');

  const sidebarComponents: any = {
    h2: ({ node, ...props }: any) => (
      <h2
        style={{
          fontSize: '10px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          marginTop: '16px',
          marginBottom: '6px',
          paddingBottom: '4px',
          color: 'rgba(255,255,255,0.55)',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
        }}
        {...props}
      />
    ),
    h3: ({ node, ...props }: any) => (
      <h3 style={{ fontSize: '12px', fontWeight: 600, marginTop: '6px', marginBottom: '2px', color: '#fff' }} {...props} />
    ),
    p: ({ node, children, ...props }: any) => (
      <p style={{ fontSize: '11.5px', lineHeight: '1.5', color: 'rgba(255,255,255,0.8)', marginBottom: '4px' }} {...props}>{children}</p>
    ),
    ul: ({ node, ...props }: any) => (
      <ul style={{ listStyleType: 'disc', paddingLeft: '14px', marginBottom: '8px' }} {...props} />
    ),
    li: ({ node, ...props }: any) => (
      <li style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.85)', lineHeight: '1.45', marginBottom: '2px' }} {...props} />
    ),
    strong: ({ node, ...props }: any) => <strong style={{ fontWeight: 600, color: '#fff' }} {...props} />,
    em: ({ node, ...props }: any) => <em style={{ fontStyle: 'normal', fontSize: '11px', color: 'rgba(255,255,255,0.55)' }} {...props} />,
    a: ({ node, ...props }: any) => <a style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'underline' }} {...props} />,
  };

  const mainComponents: any = {
    h2: ({ node, ...props }: any) => {
      const isFirst = isFirstH2;
      isFirstH2 = false;
      return (
        <h2
          style={{
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px',
            marginTop: isFirst ? '0' : '18px',
            paddingBottom: '4px',
            color: '#64748b',
            borderBottom: '1px solid #e2e8f0',
          }}
          {...props}
        />
      );
    },
    h3: ({ node, ...props }: any) => (
      <h3 style={{ fontSize: '13.5px', fontWeight: 700, marginTop: '10px', marginBottom: '0', color: '#0f172a' }} {...props} />
    ),
    p: ({ node, children, ...props }: any) => (
      <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#475569', marginBottom: '6px' }} {...props}>{children}</p>
    ),
    ul: ({ node, ...props }: any) => (
      <ul style={{ listStyleType: 'disc', paddingLeft: '18px', marginBottom: '8px' }} {...props} />
    ),
    li: ({ node, ...props }: any) => (
      <li style={{ fontSize: '13px', color: '#475569', lineHeight: '1.45', marginBottom: '3px' }} {...props} />
    ),
    strong: ({ node, ...props }: any) => <strong style={{ fontWeight: 600, color: '#1e293b' }} {...props} />,
    em: ({ node, ...props }: any) => <em style={{ fontStyle: 'normal', fontSize: '12px', color: '#94a3b8' }} {...props} />,
    a: ({ node, ...props }: any) => <a style={{ color: primaryColor, fontWeight: 500 }} {...props} />,
    hr: () => <hr style={{ margin: '10px 0', borderColor: '#e2e8f0', borderTopWidth: '1px' }} />,
  };

  return (
    /*
      Key trick for multi-page PDFs:
      The color column is set as a backgroundImage linear-gradient on the PARENT wrapper.
      CSS background repeats on every printed page, so the color fills page 1, 2, 3... automatically.
      The sidebar child div is transparent — it only positions the content.
    */
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      width: '100%',
      minHeight: '297mm',
      backgroundImage: `linear-gradient(to right, ${primaryColor} 70mm, #ffffff 70mm)`,
      WebkitPrintColorAdjust: 'exact',
      printColorAdjust: 'exact',
    } as React.CSSProperties}>
      {/* Sidebar — transparent bg, positioned over the gradient */}
      <div
        style={{
          width: '70mm',
          flexShrink: 0,
          padding: '12mm 8mm',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: 'transparent',
        }}
      >
        {/* Profile photo */}
        {profileImage && (
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              overflow: 'hidden',
              marginBottom: '10px',
              border: '3px solid rgba(255,255,255,0.35)',
              flexShrink: 0,
            }}
          >
            <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        {/* Name */}
        <h1
          style={{
            fontSize: '16px',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: subtitle ? '4px' : '10px',
          }}
        >
          {name}
        </h1>

        {/* Subtitle / Job title */}
        {subtitle && (
          <p
            style={{
              fontSize: '11px',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.75)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              lineHeight: 1.3,
              marginBottom: '10px',
            }}
          >
            {subtitle}
          </p>
        )}
        {/* Contact items with icons */}
        <div style={{ width: '100%', textAlign: 'left', marginBottom: '4px' }}>
          {contactItems.map((item, i) => (
            item.href ? (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '5px',
                  color: 'rgba(255,255,255,0.85)',
                  textDecoration: 'none',
                  fontSize: '11px',
                  lineHeight: 1.3,
                  wordBreak: 'break-all',
                }}
              >
                <span style={{ color: 'rgba(255,255,255,0.6)', flexShrink: 0 }}><item.Icon /></span>
                <span>{item.text}</span>
              </a>
            ) : (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '5px',
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: '11px',
                  lineHeight: 1.3,
                }}
              >
                <span style={{ color: 'rgba(255,255,255,0.6)', flexShrink: 0 }}><item.Icon /></span>
                <span>{item.text}</span>
              </div>
            )
          ))}
        </div>

        {/* Sidebar sections (Skills, Education, etc.) */}
        <div style={{ width: '100%', textAlign: 'left', flex: 1 }}>
          <ReactMarkdown components={sidebarComponents}>{sidebarMd}</ReactMarkdown>
        </div>
      </div>

      {/* Main content — white area to the right of the gradient */}
      <div style={{ flex: 1, padding: '12mm 12mm', backgroundColor: 'transparent' }}>
        <ReactMarkdown components={mainComponents}>{mainMd}</ReactMarkdown>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────
// TEMPLATE 3: CREATIVE BOLD
// ─────────────────────────────────────────────
function CreativeTemplate({ markdown, primaryColor, profileImage }: { markdown: string; primaryColor: string; profileImage: string | null }) {
  const { name, restMarkdown } = parseHeader(markdown);
  let isFirstP = true;
  let isFirstH2 = true;

  // Extract contact line (first paragraph)
  const firstPMatch = restMarkdown.match(/^([^\n#][^\n]*)\n/m);
  const contactLine = firstPMatch ? firstPMatch[1] : '';
  const bodyMarkdown = firstPMatch ? restMarkdown.replace(firstPMatch[0], '') : restMarkdown;

  const bodyComponents: any = {
    h2: ({ node, ...props }: any) => {
      const isFirst = isFirstH2;
      isFirstH2 = false;
      return (
        <h2
          className="text-[13px] font-extrabold uppercase tracking-[0.12em] mb-2 flex items-center gap-2"
          style={{ marginTop: isFirst ? '8px' : '16px', color: primaryColor }}
          {...props}
        />
      );
    },
    h3: ({ node, ...props }: any) => (
      <h3 className="text-[13.5px] font-bold mt-3 mb-0 text-slate-900" {...props} />
    ),
    p: ({ node, children, ...props }: any) => {
      if (isFirstP) {
        isFirstP = false;
        return null; // already handled in header
      }
      return <p className="text-[13px] leading-relaxed text-slate-600 mb-2" {...props}>{children}</p>;
    },
    ul: ({ node, ...props }: any) => (
      <ul className="mb-3 pl-4 space-y-0.5" style={{ listStyleType: 'disc' }} {...props} />
    ),
    li: ({ node, ...props }: any) => (
      <li className="text-[13px] text-slate-700 leading-snug" {...props} />
    ),
    strong: ({ node, ...props }: any) => <strong className="font-semibold text-slate-900" {...props} />,
    em: ({ node, ...props }: any) => <em className="text-slate-400 not-italic text-[12px]" {...props} />,
    a: ({ node, ...props }: any) => <a className="font-medium" style={{ color: primaryColor }} {...props} />,
    hr: () => <hr className="my-4 border-slate-200" />,
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Hero header */}
      <div
        className="shrink-0 relative overflow-hidden"
        style={{ backgroundColor: primaryColor, padding: '10mm 14mm 9mm' }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-10 -right-10 w-48 h-48 rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
        />
        <div
          className="absolute bottom-0 left-20 w-24 h-24 rounded-full"
          style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
        />

        <div className="relative flex items-center gap-5">
          {profileImage && (
            <div
              className="w-20 h-20 rounded-full overflow-hidden shrink-0"
              style={{ border: '3px solid rgba(255,255,255,0.4)' }}
            >
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div>
            <h1 className="text-[26px] font-black text-white uppercase tracking-tight leading-none mb-1">{name}</h1>
            <p className="text-[12px] text-white/75 font-medium leading-relaxed">{contactLine}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 bg-white overflow-hidden" style={{ padding: '10mm 14mm' }}>
        <ReactMarkdown components={bodyComponents}>{bodyMarkdown}</ReactMarkdown>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main export
// ─────────────────────────────────────────────
export function CVPreview({ markdown, template, primaryColor, profileImage }: CVPreviewProps) {
  return (
    <div
      id="cv-preview-container"
      className="bg-white text-slate-800 font-sans text-left relative"
      style={{
        width: '210mm',
        minHeight: '297mm',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,0,0,0.06)',
      }}
    >
      {template === 'minimalist' && (
        <MinimalistTemplate markdown={markdown} primaryColor={primaryColor} profileImage={profileImage} />
      )}
      {template === 'modern' && (
        <ModernTemplate markdown={markdown} primaryColor={primaryColor} profileImage={profileImage} />
      )}
      {template === 'creative' && (
        <CreativeTemplate markdown={markdown} primaryColor={primaryColor} profileImage={profileImage} />
      )}
    </div>
  );
}
