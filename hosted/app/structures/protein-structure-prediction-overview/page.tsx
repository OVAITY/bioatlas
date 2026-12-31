import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function parseHeading(level: number, text: string): string {
  const idMatch = text.match(/\{#([a-zA-Z0-9_-]+)\}\s*$/);
  let id: string;
  let cleanText: string;
  
  if (idMatch) {
    id = idMatch[1];
    cleanText = text.replace(/\s*\{#[a-zA-Z0-9_-]+\}\s*$/, '').trim();
  } else {
    cleanText = text.trim();
    id = slugify(cleanText);
  }
  
  return `<h${level} id="${id}">${cleanText}</h${level}>`;
}

function parseMarkdown(md: string) {
  const html = md
    .replace(/^###### (.*$)/gim, (_, text) => parseHeading(6, text))
    .replace(/^##### (.*$)/gim, (_, text) => parseHeading(5, text))
    .replace(/^#### (.*$)/gim, (_, text) => parseHeading(4, text))
    .replace(/^### (.*$)/gim, (_, text) => parseHeading(3, text))
    .replace(/^## (.*$)/gim, (_, text) => parseHeading(2, text))
    .replace(/^# (.*$)/gim, (_, text) => parseHeading(1, text))
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/```[\s\S]*?```/g, (match) => `<pre><code>${match.slice(3, -3)}</code></pre>`)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/^- (.*$)/gim, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>(\n|$))+/g, (match) => `<ul>${match}</ul>`)
    .replace(/\n\n+/g, '</p><p>')
    .replace(/^(?!<[hul]|<\/|<p)/gim, '<p>')
    .replace(/(?![>\n])$/gim, '</p>');
  return html;
}

export const metadata = {
  title: 'State of the Field: Protein Structure Prediction | BioAtlas',
  description: 'Overview of protein structure prediction covering AlphaFold, RoseTTAFold, ESMFold, ColabFold, homology modelling, CASP assessments, and where predictions are reliable or unreliable.',
};

export default function Page() {
  const mdPath = path.join(process.cwd(), '../editorial/protein-structure-prediction-state-of-field-2026-12-31.md');
  const markdown = readFileSync(mdPath, 'utf-8');
  const html = parseMarkdown(markdown);
  
  const styles = `
    .content-wrapper { max-width: 900px; margin: 0 auto; padding: 2rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.7; font-size: 16px; }
    .content-wrapper h1 { font-size: 2.5rem; margin-top: 2rem; margin-bottom: 1rem; font-weight: 700; }
    .content-wrapper h2 { font-size: 1.8rem; margin-top: 2.5rem; margin-bottom: 0.8rem; font-weight: 600; border-bottom: 2px solid #ddd; padding-bottom: 0.3rem; }
    .content-wrapper h3 { font-size: 1.4rem; margin-top: 2rem; margin-bottom: 0.6rem; font-weight: 600; }
    .content-wrapper h4 { font-size: 1.2rem; margin-top: 1.5rem; margin-bottom: 0.5rem; font-weight: 600; }
    .content-wrapper h5 { font-size: 1.1rem; margin-top: 1.2rem; margin-bottom: 0.4rem; font-weight: 600; }
    .content-wrapper h6 { font-size: 1rem; margin-top: 1rem; margin-bottom: 0.4rem; font-weight: 600; }
    .content-wrapper p { margin-bottom: 1rem; }
    .content-wrapper ul { margin-left: 1.5rem; margin-bottom: 1rem; }
    .content-wrapper code { background: #f5f5f5; padding: 0.2rem 0.4rem; border-radius: 3px; font-size: 0.9em; font-family: monospace; }
    .content-wrapper pre { background: #f5f5f5; padding: 1rem; border-radius: 6px; overflow: auto; margin-bottom: 1rem; }
    .content-wrapper pre code { background: none; padding: 0; }
    .content-wrapper blockquote { border-left: 4px solid #ddd; padding-left: 1rem; margin-left: 0; font-style: italic; color: #666; }
    .content-wrapper a { color: #0066cc; text-decoration: none; }
    .content-wrapper a:hover { text-decoration: underline; }
    .content-wrapper table { border-collapse: collapse; width: 100%; margin-bottom: 1.5rem; }
    .content-wrapper th, .content-wrapper td { border: 1px solid #ddd; padding: 0.75rem; text-align: left; }
    .content-wrapper th { background: #f5f5f5; font-weight: 600; }
  `;
  
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="content-wrapper">
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <hr style={{ margin: '3rem 0', border: 'none', borderTop: '1px solid #ddd' }} />
        <nav style={{ padding: '1.5rem', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Related Resources</h3>
          <ul style={{ marginBottom: 0 }}>
            <li><Link href="/learn/protein-structure-prediction">Protein Structure Prediction Primer (For Newcomers)</Link></li>
            <li><Link href="/models/foundation-models-overview">Foundation Models Overview</Link></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
            <li><a href="/#/glossary">BioAtlas Glossary and methods</a></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
            <li><a href="/#/structures">Structures catalogue</a></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
            <li><a href="/#/models">Models catalogue</a></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
            <li><a href="/#/intelligence">Discover developments</a></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
            <li><a href="/#/learn">Learning Hub</a></li>
          </ul>
        </nav>
      </div>
    </>
  );
}

export const runtime = 'nodejs';
