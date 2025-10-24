//
// deno -A .misc/bloatware.ts | pbcopy
//

const output = [] as string[];
const log = (str: string) => output.push(str);

const _getName = ($type = '') => {
  if ($type.includes('PackageBloatwareStep')) return 'Packages';
  if ($type.includes('FeatureBloatwareStep')) return 'Features';
  if ($type.includes('CapabilityBloatwareStep')) return 'Capabilities';
  return null;
};

const _addStep = (acc, step) => {
  const name = _getName(step.$type);
  if (!name) return;

  acc[name] = acc[name] || [];
  acc[name].push([step.Selector, step.AppliesTo]);
};

const _printStep = (acc, name) =>
  acc[name] && log('    ' + name + ': ' + JSON.stringify(acc[name]) + ', ');

const collect = (data: any) => {
  log('export const BLOATWARE = new Map([');

  for (const item of data) {
    const configKey = 'Remove' + (item.Token || item.DisplayName).replace(/ /g, '');
    const acc = {}; for (const step of item.Steps) _addStep(acc, step);

    log('  ["' + configKey + '", {');
    _printStep(acc, 'Packages');
    _printStep(acc, 'Features');
    _printStep(acc, 'Capabilities');
    log('  }],');
  }

  log(']);');
};

const bloatwareLink = 'https://raw.githubusercontent.com/cschneegans/unattend-generator/refs/heads/master/resource/Bloatware.json';

fetch(bloatwareLink)
  .then(response =>  response.json())
  .then(data => {
    collect(data);
    const result = output.join('\n');
    console.log(result);
  });
