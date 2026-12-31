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
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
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
  title: 'Protein Structure Prediction Primer | BioAtlas',
  description: 'Introduction to protein structure prediction: homology modelling, AlphaFold, confidence scores, and when predictions are reliable.',
};

export default function Page() {
  const mdPath = path.join(process.cwd(), '../editorial/protein-structure-prediction-primer-2026-12-31.md');
  const markdown = readFileSync(mdPath, 'utf-8');
  const html = parseMarkdown(markdown);
  
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, -apple-system, sans-serif', lineHeight: 1.6 }}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <hr style={{ margin: '3rem 0', border: 'none', borderTop: '1px solid #ddd' }} />
      <nav style={{ padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h3 style={{ marginTop: 0 }}>Explore More</h3>
        <ul style={{ marginBottom: 0 }}>
          <li><Link href="/structures/protein-structure-prediction-overview">State of the Field: Protein Structure Prediction (Expert Overview)</Link></li>
          <li><Link href="/learn/foundation-models">Foundation Models Primer</Link></li>
          <li><Link href="/models/foundation-models-overview">Foundation Models Overview</Link></li>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
          <li><a href="/#/glossary">BioAtlas Glossary</a></li>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Hash-based SPA routes for the main single-page app */}
          <li><a href="/#/learn">Learning Hub</a></li>
        </ul>
      </nav>
    </div>
  );
}

export const runtime = 'nodejs';
