import { readFileSync } from 'node:fs';
import { parseJsonc } from '../lib/utils.ts';
import generateXml from '../lib/generator.ts';

const main = async () => {
  const fname = process.argv[2];
  try {
    const content = readFileSync(fname || process.stdin.fd, 'utf-8');
    if (content) process.stdout.write(generateXml(parseJsonc(content)));
  } catch (error) {
    const source = fname ? `file '${fname}'` : 'stdin';
    console.error(`Error reading from ${source}: ${error.message}`);
  }
}

main();
