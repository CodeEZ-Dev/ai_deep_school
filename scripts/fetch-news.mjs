import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Zero-dependency official RSS/Atom aggregator for AI Deep School (/news/).
 * Executed weekly by .github/workflows/update-news.yml (or manually via `node scripts/fetch-news.mjs`).
 */

const FEEDS = [
  {
    name: 'Hugging Face Blog',
    url: 'https://huggingface.co/blog/feed.xml',
    defaultCategory: 'LLMs & Open Weights',
    defaultLesson: ['/genai/peft-lora-qlora/', 'Explore Fine-Tuning'],
  },
  {
    name: 'PyTorch Blog',
    url: 'https://pytorch.org/blog/feed.xml',
    defaultCategory: 'MLOps & Infra',
    defaultLesson: ['/deep-learning/perceptron/', 'Deep Learning Basics'],
  },
  {
    name: 'OpenAI News',
    url: 'https://openai.com/news/rss.xml',
    defaultCategory: 'LLMs & Open Weights',
    defaultLesson: ['/genai/how-chatgpt-is-trained/', 'How LLMs Work'],
  },
  {
    name: 'GitHub AI & ML Blog',
    url: 'https://github.blog/ai-and-ml/feed/',
    defaultCategory: 'Agents & MCP',
    defaultLesson: ['/mcp/mcp-introduction/', 'Explore MCP & Agents'],
  },
  {
    name: 'NVIDIA GenAI Blog',
    url: 'https://developer.nvidia.com/blog/category/generative-ai/feed/',
    defaultCategory: 'MLOps & Infra',
    defaultLesson: ['/mlops/containers-vs-vms/', 'MLOps & Infra'],
  },
  {
    name: 'Python Insider',
    url: 'https://blog.python.org/feeds/posts/default?alt=rss',
    defaultCategory: 'Python & Data',
    defaultLesson: ['/python/variables/', 'Python Foundations'],
  },
  {
    name: 'Google Research Blog',
    url: 'https://research.google/blog/rss/',
    defaultCategory: 'Research & Learning',
    defaultLesson: ['/machine-learning/what-is-ml/', 'ML Foundations'],
  },
  {
    name: 'Sebastian Raschka',
    url: 'https://sebastianraschka.com/rss.xml',
    defaultCategory: 'LLMs & Open Weights',
    defaultLesson: ['/deep-learning/scaled-dot-product-attention/', 'Transformer Attention'],
  },
  {
    name: 'Ahead of AI (Raschka)',
    url: 'https://magazine.sebastianraschka.com/feed',
    defaultCategory: 'Research & Learning',
    defaultLesson: ['/deep-learning/scaled-dot-product-attention/', 'Transformer Architecture'],
  },
  {
    name: 'Simon Willison’s Weblog',
    url: 'https://simonwillison.net/atom/everything/',
    defaultCategory: 'LLMs & Open Weights',
    defaultLesson: ['/rag/rag-architecture/', 'RAG Architecture'],
  },
];

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function cleanText(raw, maxLen = 185) {
  const plain = decodeEntities(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).replace(/\s+\S*$/, '')}...`;
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? m[1] : '';
}

function extractAtomLink(block) {
  const alt = block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i);
  if (alt) return alt[1];
  const anyHref = block.match(/<link[^>]*href=["']([^"']+)["']/i);
  if (anyHref) return anyHref[1];
  return decodeEntities(extractTag(block, 'link')).trim();
}

function classify(title, summary, fallback) {
  const text = `${title} ${summary}`.toLowerCase();
  if (/\bmcp\b|model context protocol|agentic|langgraph|multi-agent|tool call/.test(text)) {
    return ['Agents & MCP', '/mcp/mcp-introduction/', 'Explore MCP & Agents'];
  }
  if (/\brag\b|retrieval|vector|embedding|chromadb|faiss|pinecone/.test(text)) {
    return ['RAG & Search', '/rag/rag-architecture/', 'Master RAG'];
  }
  if (/python|pandas|numpy|sqlite|typing|uv |pytest/.test(text)) {
    return ['Python & Data', '/python/variables/', 'Python Track'];
  }
  if (/docker|mlops|kubernetes|cuda|inference|vllm|pytorch|serving|benchmark/.test(text)) {
    return ['MLOps & Infra', '/mlops/containers-vs-vms/', 'MLOps & Serving'];
  }
  if (/lora|qlora|fine-tun|distil|bert|qwen|llama|mistral|gemini|llm|transformer/.test(text)) {
    return ['LLMs & Open Weights', '/llm-finetune/ft-kd-explained/', 'Fine-Tuning Guide'];
  }
  return [fallback[0], fallback[1], fallback[2]];
}

function parseFeed(xml, feedMeta) {
  const isAtom = /<entry[\s>]/i.test(xml) && !/<item[\s>]/i.test(xml);
  const blocks = xml.match(isAtom ? /<entry[\s>][\s\S]*?<\/entry>/gi : /<item[\s>][\s\S]*?<\/item>/gi) || [];
  const items = [];

  for (const block of blocks.slice(0, 6)) {
    const title = cleanText(extractTag(block, 'title'), 140);
    const url = (isAtom ? extractAtomLink(block) : decodeEntities(extractTag(block, 'link')).trim()).replace(/\s+/g, '');
    if (!title || !/^https:\/\//i.test(url)) continue;

    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date');
    const parsedDate = Date.parse(decodeEntities(rawDate).trim());
    const publishedAt = Number.isNaN(parsedDate) ? new Date().toISOString() : new Date(parsedDate).toISOString();

    const rawSummary =
      extractTag(block, 'description') ||
      extractTag(block, 'summary') ||
      extractTag(block, 'content');
    const summary = cleanText(rawSummary, 185);
    const [category, lessonPath, lessonLabel] = classify(title, summary, [
      feedMeta.defaultCategory,
      feedMeta.defaultLesson[0],
      feedMeta.defaultLesson[1],
    ]);

    items.push({
      id: `${feedMeta.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Buffer.from(url).toString('base64url').slice(0, 12)}`,
      title,
      url,
      source: feedMeta.name,
      publishedAt,
      category,
      summary,
      lessonPath,
      lessonLabel,
    });
  }

  return items;
}

async function main() {
  const allItems = [];
  const activeSources = [];

  for (const feed of FEEDS) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      const res = await fetch(feed.url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'AIDeepSchool-NewsBot/1.0 (+https://codeez-dev.github.io/ai_deep_school/)' },
      });
      clearTimeout(timer);
      if (!res.ok) {
        console.warn(`[WARN] ${feed.name}: HTTP ${res.status}`);
        continue;
      }
      const xml = await res.text();
      const parsed = parseFeed(xml, feed);
      console.log(`[OK] ${feed.name}: ${parsed.length} items`);
      if (parsed.length > 0) {
        activeSources.push(feed.name);
        allItems.push(...parsed);
      }
    } catch (err) {
      console.warn(`[WARN] ${feed.name}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  allItems.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  const outPath = path.resolve(process.cwd(), 'public', 'news.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const payload = {
    lastUpdated: new Date().toISOString(),
    sources: activeSources,
    items: allItems.slice(0, 54),
  };

  await fs.writeFile(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${payload.items.length} news items from ${activeSources.length} sources to public/news.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
