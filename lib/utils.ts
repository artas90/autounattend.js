// -- private -- -- --

import fs from 'node:fs';
import path from 'node:path';
import proc from 'node:child_process';

const rootDir = path.join(path.dirname(import.meta.url.replace('file://', '')), '..');

const TRIM_NEWLINE = /^\s+|\s+$/g;

const escapeXml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/>/g, "&gt;")
    .replace(/</g, "&lt;")
    .replace(/«/g, "&#xAB;")
    .replace(/»/g, "&#xBB;")
    .replace(/…/g, "&#x2026;")
    .replace(/&amp;#x/g, "&#x");

const indentLines = (templateSource: string, indent = 0) => {
  const [line1, ...lines] = templateSource.split("\n");
  const rendered = [line1, ...lines.map((line) => " ".repeat(indent) + line)];
  return rendered.join("\n");
};

const renderXmlTag = (
  tag: string,
  indent: number,
  endIndent: number,
  rendered: string,
  targetPath: string | null
) => {
  return [
    `<${tag}${targetPath ? ` path="${targetPath}"` : ""}>`,
    escapeXml(indentLines(rendered, indent)),
    " ".repeat(endIndent) + `</${tag}>`,
  ].join("\n");
};

const _joinTemplate = (strings: TemplateStringsArray, ...values: any[]) =>
  strings.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '');;

// -- public functions -- -- --

export { TRIM_NEWLINE, escapeXml, indentLines };

export const isObject = (value: any): value is object =>
  Object.prototype.toString.call(value) === "[object Object]";

export type BooleanOptions<T extends string> = { [K in T]: boolean };

export const makePs1List = (indent: number) => {
  const indentStr = " ".repeat(indent);
  return (items: string[]) =>
    `${indentStr}${items.map((p) => `'${p}'`).join(`\;\n${indentStr}`)};`;
};

export const toDword = ([k, v]: [string, number]) =>
  [`'${k}'`, v] as [string, number];

export const makeTag =
  (tag: string, indent: number = 0, endIndent: number = 0) =>
    (rendered: string, targetPath: string | null = null) =>
      renderXmlTag(tag, indent, endIndent, rendered, targetPath);

// -- -- -- --

export const cmd = (strings: TemplateStringsArray, ...values: any[]) =>
  proc.execSync(_joinTemplate(strings, ...values), { stdio: 'inherit' });

export const echo = (strings: TemplateStringsArray, ...values: any[]) =>
  console.log(_joinTemplate(strings, ...values));

export const listDir = (dir: string) =>
  fs.readdirSync(path.join(rootDir, dir)).sort();

export const readFile = (file: string) => 
  fs.readFileSync(path.join(rootDir, file), 'utf8')
    .replace(TRIM_NEWLINE, '')
    .trim();

export const writeFile = (file: string, content: string) =>
  fs.writeFileSync(path.join(rootDir, file), content);

// github.com/tarkh/json-easy-strip
const stripJsonComments = (jsonc: string) => jsonc.replace(
  /\\"|"(?:\\"|[^"])*"|(\/\/.*|\/\*[\s\S]*?\*\/)/g,
  (m, g) => g ? "" : m
);

export const parseJsonc = (jsonc: string) => {
  return JSON.parse(stripJsonComments(jsonc));
};

export const areFilesIdentical = (file1: string, file2: string) =>
  console.log(` - Files '${file1}' and '${file2}' - ${
    readFile(file1) === readFile(file2) ? 'IDENTICAL' : 'DIFFERENT'
  }`);
