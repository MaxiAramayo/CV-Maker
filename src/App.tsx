import { useState } from 'react';
import { Layout } from './components/Layout';
import { Sidebar } from './components/Sidebar';
import { MarkdownEditor } from './components/MarkdownEditor';
import { CVPreview } from './components/CVPreview';
import { DocsModal } from './components/DocsModal';
import { useSavedCVs } from './hooks/useSavedCVs';

const DEFAULT_MD = `# Jane Doe
**Senior Full Stack Engineer**
jane.doe@email.com | +1 (555) 123-4567 | linkedin.com/in/janedoe | github.com/janedoe | New York, NY

## Professional Summary
Results-driven Full Stack Engineer with 6+ years of experience building scalable web applications and leading cross-functional teams. Proven track record of delivering high-impact features for products used by millions. Passionate about clean architecture, developer experience, and modern UI engineering.

## Experience

### Senior Software Engineer
**Acme Corp** | *Jan 2021 – Present* | Remote
- Architected and shipped a real-time collaboration feature used by 500K+ daily active users, reducing churn by 18%.
- Led a team of 5 engineers in migrating a monolithic Rails app to a React + Node.js microservices stack.
- Reduced CI build time by 60% by introducing parallel test sharding and caching strategies.
- Mentored 4 junior engineers through code reviews, 1-on-1s and pair-programming sessions.

### Software Engineer
**StartupXYZ** | *Jun 2018 – Dec 2020* | San Francisco, CA
- Built the core dashboard from scratch using React, TypeScript, and GraphQL — shipped in 3 months.
- Integrated Stripe Billing API enabling subscription revenue; processed $2M+ in the first quarter post-launch.
- Improved API response times by 40% through query optimization and Redis caching.
- Collaborated with design team to implement a pixel-perfect, accessible component library (WCAG 2.1 AA).

### Junior Frontend Developer
**Agency Digital** | *Mar 2017 – May 2018* | New York, NY
- Developed responsive landing pages and e-commerce features for 10+ clients using React and SCSS.
- Introduced automated Lighthouse CI checks, improving average page performance score from 62 to 91.

## Education

### B.S. Computer Science
**New York University** | *May 2017*
GPA: 3.85/4.0 — Dean's List 4 semesters

## Skills
- **Languages:** TypeScript, JavaScript, Python, SQL, HTML/CSS
- **Frontend:** React, Next.js, Vite, Tailwind CSS, Zustand, React Query
- **Backend:** Node.js, Express, GraphQL, REST APIs, PostgreSQL, Redis
- **DevOps:** Docker, GitHub Actions, AWS (EC2, S3, Lambda), Vercel
- **Testing:** Jest, Playwright, Cypress, Testing Library

## Certifications
- AWS Certified Developer – Associate (2023)
- Google Professional Cloud Developer (2022)`;

function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MD);
  const [template, setTemplate] = useState('minimalist');
  const [primaryColor, setPrimaryColor] = useState('#2563eb');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showDocs, setShowDocs] = useState(false);

  const { saves, saveCV, deleteCV, renameCV } = useSavedCVs();

  // ─── Saves handlers ────────────────────────────────────────────────────────
  const handleSaveCV = (name: string) => {
    saveCV(name, markdown, template, primaryColor, profileImage);
  };

  const handleLoadCV = (save: { markdown: string; template: string; primaryColor: string; profileImage: string | null }) => {
    setMarkdown(save.markdown);
    setTemplate(save.template);
    setPrimaryColor(save.primaryColor);
    setProfileImage(save.profileImage);
  };

  // ─── PDF Export ────────────────────────────────────────────────────────────
  const handleExportPDF = () => {
    const element = document.getElementById('cv-preview-container');
    if (!element) return;

    const clone = element.cloneNode(true) as HTMLElement;
    clone.style.boxShadow = 'none';
    clone.style.margin = '0';

    const printWindow = window.open('', '_blank', 'width=900,height=1200');
    if (!printWindow) {
      alert('Please allow pop-ups for this site to export the PDF.');
      return;
    }

    const styleSheets = Array.from(document.styleSheets)
      .map(sheet => {
        try {
          return Array.from(sheet.cssRules).map(rule => rule.cssText).join('\n');
        } catch {
          return sheet.href ? `@import url("${sheet.href}");` : '';
        }
      })
      .join('\n');

    const modernBgDiv = template === 'modern'
      ? `<div style="
          position: fixed;
          left: 0;
          top: 0;
          width: 70mm;
          height: 100%;
          background-color: ${primaryColor};
          z-index: -1;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        "></div>`
      : '';

    printWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title></title>
  <style>
    ${styleSheets}

    *, *::before, *::after {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      box-sizing: border-box;
    }
    html, body {
      margin: 0;
      padding: 20px;
      background: #f1f5f9;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      min-height: 100vh;
    }
    #cv-preview-container {
      box-shadow: none !important;
      margin: 0 auto !important;
      position: relative;
      z-index: 1;
    }
    @media print {
      html, body {
        background: white !important;
        display: block !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      #cv-preview-container {
        width: 210mm !important;
        height: auto !important;
        min-height: unset !important;
        overflow: visible !important;
        box-shadow: none !important;
        margin: 0 !important;
        position: static !important;
      }
      h2 { page-break-after: avoid; break-after: avoid; }
      h3 { page-break-after: avoid; break-after: avoid; }
      h3 + p, h3 + ul { page-break-before: avoid; break-before: avoid; }
      li { page-break-inside: avoid; break-inside: avoid; }
      p { page-break-inside: avoid; break-inside: avoid; }
      * { orphans: 3; widows: 3; }
      @page { size: A4 portrait; margin: 0; }
    }
  </style>
</head>
<body>
  ${modernBgDiv}
  ${clone.outerHTML}
  <script>
    document.fonts.ready.then(function () {
      setTimeout(function () {
        window.print();
        window.onafterprint = function () { window.close(); };
      }, 600);
    });
  </script>
</body>
</html>`);

    printWindow.document.close();
  };

  return (
    <>
      <Layout
        sidebar={
          <Sidebar
            template={template}
            setTemplate={setTemplate}
            primaryColor={primaryColor}
            setPrimaryColor={setPrimaryColor}
            onImageUpload={setProfileImage}
            profileImage={profileImage}
            onExport={handleExportPDF}
            onOpenDocs={() => setShowDocs(true)}
            saves={saves}
            onSaveCV={handleSaveCV}
            onLoadCV={handleLoadCV}
            onDeleteCV={deleteCV}
            onRenameCV={renameCV}
          />
        }
        editor={<MarkdownEditor value={markdown} onChange={setMarkdown} />}
        preview={
          <CVPreview
            markdown={markdown}
            template={template}
            primaryColor={primaryColor}
            profileImage={profileImage}
          />
        }
      />

      {showDocs && <DocsModal onClose={() => setShowDocs(false)} />}
    </>
  );
}

export default App;
