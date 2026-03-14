# ProCV Builder

> A professional, ATS-optimized resume generator powered by Markdown — runs entirely in the browser, no sign-up required.

![ProCV Builder main interface](public/screenshot-main.png)

---

## ✨ Features

- **Markdown-powered editor** — write your CV in plain Markdown with live preview
- **3 professional templates** — Executive, Modern Split, and Creative Bold
- **8 accent color presets** + full custom color picker
- **Profile photo upload** — drag & drop or click to upload, shown on every template
- **LocalStorage saves** — save, load, rename, and delete multiple named CV versions locally
- **Built-in documentation** — in-app guide with Markdown structure rules, template tips, ATS advice, and a quick reference
- **A4 PDF export** — generates a pixel-perfect PDF via the browser print engine (no server, no installs)
- **Mobile-friendly** — tabbed layout adapts seamlessly to small screens
- **100% offline** — no backend, no analytics, no data leaves your browser

---

## 📸 Screenshots

<table>
  <tr>
    <td><strong>Main Interface</strong></td>
    <td><strong>Saved CVs Panel</strong></td>
    <td><strong>Documentation Modal</strong></td>
  </tr>
  <tr>
    <td><img src="public/screenshot-main.png" alt="Main Interface" width="280"/></td>
    <td><img src="public/screenshot-saves.png" alt="Saves Panel" width="280"/></td>
    <td><img src="public/screenshot-docs.png" alt="Docs Modal" width="280"/></td>
  </tr>
</table>

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/cv-generator.git
cd cv-generator

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

The output will be in the `dist/` folder — ready to deploy to any static hosting (Vercel, Netlify, GitHub Pages, etc.).

### Preview the production build

```bash
npm run preview
```

---

## 📝 How to Write Your CV

The editor accepts **standard Markdown**. Here's the recommended structure:

```markdown
# Your Full Name
**Your Job Title**
email@example.com | +1 555 0000 | linkedin.com/in/you | github.com/you | City

## Professional Summary
A 2–4 sentence overview of your profile and key value proposition.

## Experience

### Job Title
**Company Name** | *Jan 2022 – Present* | Location
- Achievement with measurable impact
- Another achievement

## Education

### Degree Name
**University** | *May 2020*
GPA: 3.9/4.0

## Skills
- **Languages:** TypeScript, Python, SQL
- **Tools:** Docker, GitHub Actions, AWS

## Certifications
- AWS Certified Developer (2023)
```

> **Tip:** Open the **Docs** panel inside the app for the full guide — including ATS tips, template explanations, and a quick syntax reference.

---

## 🗂 Project Structure

```
cv-generator/
├── public/                  # Static assets & screenshots
├── src/
│   ├── components/
│   │   ├── CVPreview.tsx    # Live CV renderer (3 templates)
│   │   ├── DocsModal.tsx    # In-app documentation modal
│   │   ├── Layout.tsx       # 3-column desktop / tabbed mobile layout
│   │   ├── MarkdownEditor.tsx  # Code editor with line numbers
│   │   ├── SavedCVsPanel.tsx   # LocalStorage save/load panel
│   │   └── Sidebar.tsx      # Settings, colors, photo, export controls
│   ├── hooks/
│   │   └── useSavedCVs.ts   # LocalStorage CRUD hook
│   ├── App.tsx              # Root component & state
│   ├── index.css            # Global styles & Tailwind config
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tsconfig.app.json
└── vite.config.ts
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Markdown parsing | react-markdown |
| Icons | Lucide React |
| PDF export | Browser Print API |
| Persistence | localStorage (no backend) |

---

## 📄 PDF Export

Click **Export PDF** in the sidebar. A new window will open and immediately trigger the browser's print dialog.

**Tips for best results:**
- Select **"Save as PDF"** as the destination
- Enable **"Print backgrounds"** (required for colored templates — Modern Split and Creative Bold)
- Paper size: **A4 Portrait** (set automatically)
- Margins: **None** (set automatically)

---

## 💾 Saves & LocalStorage

All saves are stored in your browser's `localStorage` under the key `procv_saved_cvs`. Each save captures:

- CV name
- Full Markdown content
- Selected template
- Accent color
- Profile photo (as base64)
- Save timestamp

> **Note:** Clearing your browser data will erase your saves. Export your CV as PDF to keep a permanent copy.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📃 License

MIT License — see [LICENSE](LICENSE) for details.
