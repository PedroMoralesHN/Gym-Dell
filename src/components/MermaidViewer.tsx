import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { Copy, CheckCircle } from 'lucide-react';

interface MermaidViewerProps {
  chart: string;
  title?: string;
}

const MermaidViewer: React.FC<MermaidViewerProps> = ({ chart, title }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'Inter, sans-serif'
    });
  }, []);

  useEffect(() => {
    const renderChart = async () => {
      if (containerRef.current && chart) {
        try {
          setError(null);
          // Clear previous
          containerRef.current.innerHTML = '';
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          const { svg } = await mermaid.render(id, chart);
          containerRef.current.innerHTML = svg;
        } catch (err: any) {
          console.error('Mermaid rendering error:', err);
          setError(err.message || 'Error renderizando el diagrama');
        }
      }
    };
    renderChart();
  }, [chart]);

  const handleCopy = () => {
    navigator.clipboard.writeText(chart).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
      {title && (
        <div className="bg-gray-50 border-b border-gray-100 p-4">
          <h3 className="font-bold text-gray-800">{title}</h3>
        </div>
      )}
      
      <div className="p-6 flex-1 overflow-auto flex items-center justify-center min-h-[400px] bg-white relative">
        {error ? (
          <div className="text-red-500 bg-red-50 p-4 rounded-lg text-sm w-full font-mono whitespace-pre-wrap">
            Error de sintaxis: {error}
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full flex items-center justify-center" />
        )}
      </div>

      <div className="bg-gray-900 p-4 text-white flex justify-between items-center border-t border-gray-800">
        <span className="text-xs font-mono text-gray-400">Código fuente de Mermaid JS</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          {copied ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-green-400">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-gray-300" />
              <span>Copiar Código</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MermaidViewer;
