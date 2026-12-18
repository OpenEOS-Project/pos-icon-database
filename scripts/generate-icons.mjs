import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const PRODUCTS_PATH = path.join(ROOT, 'data', 'products.json');
const PROMPT_PATH = path.join(ROOT, 'prompts', 'master-prompt.txt');
const STYLE_REF_PROMPT_PATH = path.join(ROOT, 'prompts', 'style-reference.txt');

// The original model. Icons without a `model` field in products.json were
// made with it via images.generate and no reference images.
const DEFAULT_MODEL = 'gpt-image-1';
// Existing icons sent as style references to newer models (images.edit).
const DEFAULT_STYLE_REFS = ['pils', 'pommes', 'crepes-nutella'];
const ICONS_1024 = path.join(ROOT, 'icons', '1024');
const ICONS_256 = path.join(ROOT, 'icons', '256');

function printUsage() {
  console.log(`
Usage: node scripts/generate-icons.mjs [options]

Options:
  --product <id>   Generate icon for a specific product only
  --force          Regenerate even if icon already exists
  --model <name>   OpenAI image model. Default: the product's "model" field,
                   then $OPENAI_IMAGE_MODEL, then gpt-image-1
  --style-refs <ids>  Comma-separated icon ids sent as style references
                   (default: pils,pommes,crepes-nutella). Only used for
                   models other than gpt-image-1.
  --help           Show this help message

Examples:
  node scripts/generate-icons.mjs                    # Generate all missing icons
  node scripts/generate-icons.mjs --product pommes   # Generate only pommes
  node scripts/generate-icons.mjs --force             # Regenerate all icons
  node scripts/generate-icons.mjs --product kaffee --model gpt-image-2.6-sunburst
  `);
}

async function main() {
  const { values } = parseArgs({
    options: {
      product: { type: 'string' },
      force: { type: 'boolean', default: false },
      model: { type: 'string' },
      'style-refs': { type: 'string' },
      help: { type: 'boolean', default: false },
    },
  });

  if (values.help) {
    printUsage();
    process.exit(0);
  }

  // Lazy-import openai and sharp so --help works without them installed
  const { default: OpenAI, toFile } = await import('openai');
  const { default: sharp } = await import('sharp');

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('Error: OPENAI_API_KEY environment variable is not set.');
    console.error('Copy .env.example to .env and add your key.');
    process.exit(1);
  }

  const openai = new OpenAI({ apiKey });
  const styleRefs = values['style-refs']
    ? values['style-refs'].split(',').map((id) => id.trim()).filter(Boolean)
    : DEFAULT_STYLE_REFS;

  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, 'utf-8'));
  const promptTemplate = fs.readFileSync(PROMPT_PATH, 'utf-8');

  // Filter to specific product if requested
  let targets = products;
  if (values.product) {
    targets = products.filter((p) => p.id === values.product);
    if (targets.length === 0) {
      console.error(`Error: Product "${values.product}" not found in products.json`);
      process.exit(1);
    }
  }

  // Ensure output directories exist
  fs.mkdirSync(ICONS_1024, { recursive: true });
  fs.mkdirSync(ICONS_256, { recursive: true });

  const total = targets.length;
  let completed = 0;
  let skipped = 0;

  for (const product of targets) {
    const icon1024 = path.join(ICONS_1024, `${product.id}.png`);
    const icon256 = path.join(ICONS_256, `${product.id}.png`);

    // Skip if icon exists and not forcing
    if (!values.force && fs.existsSync(icon1024) && fs.existsSync(icon256)) {
      skipped++;
      completed++;
      console.log(`[${completed}/${total}] ${product.name} – skipped (exists)`);
      continue;
    }

    let prompt = promptTemplate.replace('{subject}', product.prompt_subject);
    if (product.prompt_extra) {
      prompt += `\n\n${product.prompt_extra}`;
    }

    const model = values.model ?? product.model ?? process.env.OPENAI_IMAGE_MODEL ?? DEFAULT_MODEL;

    console.log(`[${completed + 1}/${total}] ${product.name} – generating (${model})...`);

    try {
      let response;
      if (model === DEFAULT_MODEL) {
        response = await openai.images.generate({
          model,
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'medium',
        });
      } else {
        // Newer gpt-image models drift from the pack's look with the text
        // prompt alone: pass existing icons as style references and ask for
        // a real alpha channel (they otherwise paint a checkerboard).
        prompt += `\n\n${fs.readFileSync(STYLE_REF_PROMPT_PATH, 'utf-8')}`;
        const image = await Promise.all(
          styleRefs.map((id) =>
            toFile(fs.createReadStream(path.join(ICONS_1024, `${id}.png`)), `${id}.png`, {
              type: 'image/png',
            }),
          ),
        );
        response = await openai.images.edit({
          model,
          image,
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'medium',
          background: 'transparent',
        });
      }

      // gpt-image models return base64 data
      const base64Data = response.data[0].b64_json;
      const imageBuffer = Buffer.from(base64Data, 'base64');

      // Save 1024px master
      fs.writeFileSync(icon1024, imageBuffer);

      // Resize to 256px
      await sharp(imageBuffer)
        .resize(256, 256, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png()
        .toFile(icon256);

      completed++;
      console.log(`[${completed}/${total}] ${product.name} – done`);
    } catch (err) {
      completed++;
      console.error(`[${completed}/${total}] ${product.name} – ERROR: ${err.message}`);
    }
  }

  console.log(`\nFinished: ${completed - skipped} generated, ${skipped} skipped, ${total} total`);
}

main();
