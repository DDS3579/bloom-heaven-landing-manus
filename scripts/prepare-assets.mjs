import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import convert from 'fbx2gltf';

const execFileAsync = promisify(execFile);
const root = process.cwd();
const sourceDir = path.join(root, 'kenney_nature-kit', 'Models', 'FBX format');
const outputDir = path.join(root, 'public', 'assets', 'models', 'external');

const assets = [
  'flower_redA',
  'flower_yellowA',
  'flower_purpleA',
  'lily_large',
  'grass_large',
  'plant_bushDetailed',
  'rock_largeA'
];

await fs.mkdir(outputDir, { recursive: true });

for (const name of assets) {
  const src = path.join(sourceDir, `${name}.fbx`);
  const dest = path.join(outputDir, `${name}.glb`);
  process.stdout.write(`Converting ${name}...\n`);
  await convert(src, dest, []);

  try {
    await execFileAsync('npx', ['gltf-transform', 'optimize', dest, dest, '--compress', 'meshopt'], {
      cwd: root,
      timeout: 120000
    });
  } catch (error) {
    process.stdout.write(`Optimization skipped for ${name}: ${error.message}\n`);
  }
}

process.stdout.write(`Assets ready in ${outputDir}\n`);
