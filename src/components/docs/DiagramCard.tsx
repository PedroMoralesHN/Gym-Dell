import { useState } from 'react';
import { MermaidDiagram } from './MermaidDiagram';

type DiagramCardProps = {
  title: string;
  description: string;
  chart: string;
};

async function copyText(text: string) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function DiagramCard({ title, description, chart }: DiagramCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await copyText(chart);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="rounded-lg bg-white p-6 shadow-dashboard ring-1 ring-slate-200 transition duration-200 hover:shadow-lg">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-950">{title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="w-fit rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800"
        >
          {copied ? 'Copiado' : 'Copiar Mermaid'}
        </button>
      </div>
      <MermaidDiagram chart={chart} />
    </section>
  );
}
