import { noTemplate, ps1Template, xmlTemplate } from '../lib/template.ts'; 
import { listDir, readFile, writeFile, cmd, parseJsonc, areFilesIdentical, echo } from '../lib/utils.ts';
import path from 'node:path';

// -- compile features -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - -

echo`-- Compiling features`;

const TEMPLATES = {
  '.xml': xmlTemplate,
  '.ps1': ps1Template,
} as const;

const compile = (file: string) => {
  echo` - ${file}`;

  const ext = path.extname(file);
  const templateFn = TEMPLATES[ext] || noTemplate;

  const fileContents = readFile('features/' + file);
  const functionCode = templateFn(fileContents).toString().replace(
    /function anonymous\(\$\n\)/,
    'export default function($)'
  );
  writeFile(`features/compiled/${file}.js`, functionCode);
};

for (const file of listDir('features').sort()) {
  if (file === 'compiled') continue;
  compile(file);
}

// -- compile single file util -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -

echo`
-- Compiling single file util
`;

cmd`deno bundle .misc/autounattend.ts > .misc/_autounattend.js`;

// -- compile tests -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - -

const test = async (dir: string) => {
  const testDir = path.join('./.misc/tests/', dir);
  const original = await import(`./tests/${dir}/get-original.ts`);
  const link = `<!--${original.pageUrl}-->`;

  // -- check typings -- -- --
  const output = [
    `import generateXml from '../../../lib/generator.ts';`,
    'generateXml(',
    readFile(`${testDir}/config.jsonc`),
    ');',
  ].join('\n');

  writeFile(`${testDir}/_typecheck.ts`, output);

  // -- bundle config -- -- --
  const config = parseJsonc(readFile(`${testDir}/config.jsonc`));
  config['@GeneratorLink@'] = link;
  writeFile(`${testDir}/_config.json`, JSON.stringify(config, null, 2));

  // -- bundle xml -- -- --
  cmd`deno run -A .misc/_autounattend.js ${testDir}/_config.json 1>${testDir}/_generated.xml 2>/dev/null`;

  // -- make iso -- -- --
  cmd`rm -rf ${testDir}/_iso && mkdir ${testDir}/_iso`;
  cmd`cat ${testDir}/_generated.xml > ${testDir}/_iso/autounattend.xml`;
  cmd`mkisofs -R -J -o ${testDir}/_generated.iso ${testDir}/_iso 2>/dev/null`;
  cmd`rm -rf ${testDir}/_iso`;


  areFilesIdentical(`${testDir}/_generated.xml`, `${testDir}/original.xml`);;
};

echo`-- Compiling tests`;

await test('arm-iot'); // for testing on Apple Silicon VM
