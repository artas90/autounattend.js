// Dump JavaScript Templating (for simple scripts)
// Based on https://johnresig.com/blog/javascript-micro-templating/
// MIT Licensed

const join = (...args: string[]) => args.join('');

// const join = (...args: string[]) => {
//   console.log('===============')
//   console.log(args.join(''))
//   console.log('---------------')
//   return args.join('');
// };

// Example: ['<%', /\u{F0000}=(.*?)%>/gu, '%>']
const dumpTemplate = (opt: [string, RegExp, string]) => (str: string) => new Function(
  "$",
  join(
    "const p=[]; p.push(`",
      str
        .replace(/\\/g, "\\\\")
        .replace(/`/g, '\u{F0001}')
        .split(opt[0]).join('\u{F0000}')
        .replace(opt[1], "`, $1, `")
        .split('\u{F0000}').join("`);")
        .split(opt[2]).join("p.push(`")
        .replace(/\u{F0001}/gu, '\\`'),
    "`); return p.join('');"
  )
);

export const noTemplate = (str: string) => new Function("$", 'return `' + str + '`;');

export const ps1Template = dumpTemplate(['<#:', /\u{F0000}=(.*?):#>/gu, ':#>']);

const _xmlTemplate = dumpTemplate(['#:', /\u{F0000}=(.*?):#/gu, ':#']);
const _xmlAlt = (s: string) => s.replace(/\<\!--:/g, "#:").replace(/:--\>/g, ":#");
export const xmlTemplate = (s: string) => _xmlTemplate(_xmlAlt(s));
