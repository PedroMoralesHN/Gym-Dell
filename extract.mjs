import fs from 'fs';

function extractData() {
  let output = '';

  // 1. Requirements
  try {
    const reqs = fs.readFileSync('./src/data/requirements.ts', 'utf-8');
    output += '\n\n=== REQUISITOS ===\n' + reqs;
  } catch (e) {}

  // 2. User Stories
  try {
    const us = fs.readFileSync('./src/data/userStories.ts', 'utf-8');
    output += '\n\n=== USER STORIES ===\n' + us;
  } catch (e) {}

  // 3. Backlog
  try {
    const backlog = fs.readFileSync('./src/data/backlog.ts', 'utf-8');
    output += '\n\n=== BACKLOG ===\n' + backlog;
  } catch (e) {}

  // 4. Diagrams
  try {
    const diagrams = fs.readFileSync('./src/data/diagrams.ts', 'utf-8');
    output += '\n\n=== DIAGRAMAS ===\n' + diagrams;
  } catch (e) {}

  // 5. Architecture
  try {
    const arch = fs.readFileSync('./src/pages/docs/Architecture.tsx', 'utf-8');
    const archMatch = arch.match(/const layers = \[(?:.|\n)*?\];/);
    if (archMatch) output += '\n\n=== ARQUITECTURA ===\n' + archMatch[0];
  } catch (e) {}

  // 6. SOLID
  try {
    const solid = fs.readFileSync('./src/pages/docs/SolidPatterns.tsx', 'utf-8');
    const solidMatch = solid.match(/const patterns = \[(?:.|\n)*?\];/);
    if (solidMatch) output += '\n\n=== SOLID ===\n' + solidMatch[0];
  } catch (e) {}

  fs.writeFileSync('extracted_info.txt', output);
  console.log('Done');
}

extractData();
