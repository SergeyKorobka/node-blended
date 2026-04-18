import handlebars from 'handlebars';
import path from 'node:path';
import fs from 'node:fs/promises';

export async function createTemplates(fileName, context) {
  const templatePath = path.resolve(`src/templates/${fileName}.html`);
  const templateSource = await fs.readFile(templatePath, 'utf-8');
  const template = handlebars.compile(templateSource);
  return template(context);
}
