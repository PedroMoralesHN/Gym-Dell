import mermaid from 'mermaid';
import { useEffect, useId, useRef } from 'react';

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  theme: 'base',
  themeVariables: {
    primaryColor: '#e0f2fe',
    primaryTextColor: '#172033',
    primaryBorderColor: '#0891b2',
    lineColor: '#64748b',
    secondaryColor: '#eef2ff',
    tertiaryColor: '#f8fafc',
    fontFamily: 'Inter, ui-sans-serif, system-ui',
  },
});

type MermaidDiagramProps = {
  chart: string;
};

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const id = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    async function renderDiagram() {
      if (!containerRef.current) return;

      try {
        const { svg } = await mermaid.render(`diagram-${id}`, chart);
        if (mounted && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch {
        if (containerRef.current) {
          containerRef.current.textContent = 'No se pudo renderizar el diagrama.';
        }
      }
    }

    renderDiagram();

    return () => {
      mounted = false;
    };
  }, [chart, id]);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4">
      <div ref={containerRef} className="mermaid min-w-[520px]" />
    </div>
  );
}
