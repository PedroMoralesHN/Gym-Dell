import fs from 'fs';
import path from 'path';

const docsDir = './src/pages/docs';
const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(docsDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Fix imports
  content = content.replace(/from '\.\.\/components\/([^']+)'/g, "from '../../components/docs/$1'");
  content = content.replace(/from '\.\.\/data\/([^']+)'/g, "from '../../data/$1'"); // data is copied to src/data, not src/data/docs. Wait, the command was `cp -r .../data/* .../data/`. So they are in `src/data/`.
  content = content.replace(/from '\.\.\/types'/g, "from '../../types/docs'");

  // Add imports if not present
  if (!content.includes('useNavigate')) {
    content = "import { useNavigate } from 'react-router-dom';\nimport { ArrowLeft } from 'lucide-react';\n" + content;
  }

  // Add navigate hook and button
  const componentNameMatch = content.match(/export (?:default )?function (\w+)/);
  if (componentNameMatch) {
    const componentName = componentNameMatch[1];
    
    content = content.replace(
      new RegExp(`function ${componentName}\\([^)]*\\) {`),
      `function ${componentName}() {\n  const navigate = useNavigate();`
    );

    content = content.replace(/return \(\s*(<[A-Za-z]+[^>]*>)/, (match, tag) => {
      return `return (\n    ${tag}\n      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}\n      <button \n        onClick={() => navigate('/configuracion')}\n        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"\n      >\n        <ArrowLeft size={20} />\n        Volver a Configuración\n      </button>`;
    });
  }

  fs.writeFileSync(filePath, content);
}

// Fix components imports
const compDir = './src/components/docs';
const compFiles = fs.readdirSync(compDir).filter(f => f.endsWith('.tsx'));
for (const file of compFiles) {
  const filePath = path.join(compDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  content = content.replace(/from '\.\.\/types'/g, "from '../../types/docs'");
  fs.writeFileSync(filePath, content);
}
console.log('Modification complete.');
