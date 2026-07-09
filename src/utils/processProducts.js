/**
 * THE BASKETS — Data Sanitization & Processing Layer
 * 
 * Handles all data cleaning requirements:
 * 1. Strips AI chat bloat from body_html
 * 2. Corrects catalog typos
 * 3. Fixes URL handle alignment
 * 4. Parses size variants from description strings
 * 5. Normalizes tags into clean categories
 * 6. Ensures collection uniqueness (no duplicates)
 * 7. Handles price anomalies gracefully
 */

// ─── TYPO CORRECTION MAP ───
const TYPO_FIXES = [
  [/Valvet\s+Tray/gi, 'Velvet Tray'],
  [/Easal\s+stand/gi, 'Easel Stand'],
  [/Hexagone\s+basket/gi, 'Hexagon Basket'],
  [/Hight\s+2\.0/gi, 'Height 2.0'],
  [/Valvet/gi, 'Velvet'],
  [/Easal/gi, 'Easel'],
  [/Hexagone/gi, 'Hexagon'],
  [/Hight/gi, 'Height'],
];

// ─── TAG NORMALIZATION MAP ───
const TAG_NORMALIZATION = {
  '#luxery decor': 'Home Decor',
  '#home acories': 'Home Decor',
  '# ketchen': 'Kitchenware',
  '# crete': 'Gift Packaging',
  '#decor': 'Home Decor',
  '#decore': 'Home Decor',
  '#home styling': 'Home Decor',
  '#basket': 'Baskets',
  '#storage box': 'Storage',
  '#woodcraft': 'Woodcraft',
  '#wooden product': 'Woodcraft',
  '#wooden tray': 'Wooden Trays',
  '#gift ideas': 'Gift Packaging',
  '#gifts': 'Gift Packaging',
  '#pakistan': 'Pakistan',
  '#tool box': 'Storage',
  '#dry fruit': 'Dry Fruit',
  'packiging': 'Gift Packaging',
  '#wooden basket': 'Baskets',
};

/**
 * Remove all AI chat interface bloat from body_html.
 * Strips <div class="qMYqUG_..."> wrappers, <section class="text-token-..."> blocks,
 * and any elements with data-turn-id, data-message-author-role, etc.
 */
function stripAIBloat(html) {
  if (!html) return '';
  
  // Remove entire qMYqUG_ container blocks and everything inside them
  let cleaned = html.replace(/<div\s+class="qMYqUG_[^"]*"[\s\S]*$/gi, '');
  
  // Remove section elements with text-token-text-primary
  cleaned = cleaned.replace(/<section\s+class="text-token-text-primary[\s\S]*?<\/section>/gi, '');
  
  // Remove divs with data-turn-id attributes
  cleaned = cleaned.replace(/<div[^>]*data-turn-id[^>]*>[\s\S]*?<\/div>/gi, '');
  
  // Remove divs with data-message-author-role
  cleaned = cleaned.replace(/<div[^>]*data-message-author-role[^>]*>[\s\S]*?<\/div>/gi, '');
  
  // Remove any remaining elements with PDq2pG_ classes
  cleaned = cleaned.replace(/<[^>]*class="[^"]*PDq2pG_[^"]*"[^>]*>[\s\S]*?<\/[^>]+>/gi, '');
  
  // Remove span elements with aria-hidden and PDq2pG_ classes
  cleaned = cleaned.replace(/<span[^>]*aria-hidden="true"[^>]*class="PDq2pG_[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');
  
  // Remove p elements with data-start/data-end attributes (AI metadata paragraphs)
  cleaned = cleaned.replace(/<p[^>]*data-start="[^"]*"[^>]*data-end="[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '');
  
  // Remove h3 elements with data-section-id that contain tags
  cleaned = cleaned.replace(/<h3[^>]*data-section-id[^>]*>[\s\S]*?<\/h3>/gi, '');
  
  // Remove any remaining markdown/prose wrapper divs
  cleaned = cleaned.replace(/<div[^>]*class="[^"]*markdown\s+prose[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
  
  // Clean up empty tags and excessive whitespace
  cleaned = cleaned.replace(/<(div|section|span)[^>]*>\s*<\/\1>/gi, '');
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
  
  return cleaned.trim();
}

/**
 * Parse clean text from sanitized HTML.
 * Extracts description paragraphs and feature lists.
 */
function parseDescription(html) {
  if (!html) return { description: '', features: [] };
  
  const cleaned = stripAIBloat(html);
  
  // Create a virtual DOM to extract text
  const parser = new DOMParser();
  const doc = parser.parseFromString(cleaned, 'text/html');
  
  // Extract main description (first <p> that has substantial text)
  let description = '';
  const paragraphs = doc.querySelectorAll('p');
  for (const p of paragraphs) {
    const text = p.textContent.trim();
    // Skip empty paragraphs, size strings, tag strings, and image-only paragraphs
    if (text.length > 50 && !text.startsWith('#') && !/^\d+[x*×]\d+/i.test(text)) {
      description = text;
      break;
    }
  }
  
  // Extract features from <ul> lists
  const features = [];
  const listItems = doc.querySelectorAll('ul li');
  listItems.forEach(li => {
    const text = li.textContent.trim();
    if (text.length > 3) {
      features.push(text);
    }
  });
  
  // Apply typo fixes to description
  let fixedDescription = description;
  for (const [pattern, replacement] of TYPO_FIXES) {
    fixedDescription = fixedDescription.replace(pattern, replacement);
  }
  
  return { description: fixedDescription, features };
}

/**
 * Parse size variants from body_html.
 * Handles formats like "48x38x10", "46x30x8<br>50x36x8", "14*14*2"
 */
function parseSizeVariants(html) {
  if (!html) return [];
  
  const cleaned = stripAIBloat(html);
  
  // Replace <br> and <br/> tags with newlines BEFORE DOMParser strips them,
  // so that "46x30x8<br>50x36x8" becomes "46x30x8\n50x36x8" instead of "46x30x850x36x8"
  const withLineBreaks = cleaned.replace(/<br\s*\/?>/gi, '\n');
  
  const parser = new DOMParser();
  const doc = parser.parseFromString(withLineBreaks, 'text/html');
  
  const sizes = [];
  const allText = doc.body.textContent;
  
  // Split by newlines and whitespace to process each potential size individually
  const lines = allText.split(/[\n\r]+/);
  
  for (const line of lines) {
    const trimmed = line.trim();
    // Match size patterns: digits separated by x, *, or × characters
    // Patterns: "48x38x10", "14*14*2", "30x10x20x30"
    const sizeMatch = trimmed.match(/^(\d+)\s*[x*×]\s*(\d+)(?:\s*[x*×]\s*(\d+))?(?:\s*[x*×]\s*(\d+))?\s*$/i);
    
    if (sizeMatch) {
      const dims = [sizeMatch[1], sizeMatch[2]];
      if (sizeMatch[3]) dims.push(sizeMatch[3]);
      if (sizeMatch[4]) dims.push(sizeMatch[4]);
      
      // Validate: individual dimensions should be reasonable (< 200 cm)
      const allValid = dims.every(d => parseInt(d) <= 200);
      if (!allValid) continue;
      
      const sizeStr = dims.join(' × ');
      if (!sizes.includes(sizeStr)) {
        sizes.push(sizeStr);
      }
    }
  }
  
  return sizes;
}

/**
 * Fix title typos
 */
function fixTitle(title) {
  let fixed = title;
  for (const [pattern, replacement] of TYPO_FIXES) {
    fixed = fixed.replace(pattern, replacement);
  }
  return fixed.trim();
}

/**
 * Generate a proper semantic handle from the product title
 */
function generateHandle(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Normalize tags into clean category labels
 */
function normalizeTags(tags) {
  if (!tags || !Array.isArray(tags)) return [];
  
  const normalized = new Set();
  
  for (const tag of tags) {
    const lower = tag.toLowerCase().trim();
    if (TAG_NORMALIZATION[lower]) {
      normalized.add(TAG_NORMALIZATION[lower]);
    }
  }
  
  return Array.from(normalized).sort();
}

/**
 * Format price from Shopify string to display format
 */
function formatPrice(priceStr) {
  const num = parseFloat(priceStr);
  if (isNaN(num)) return '—';
  return `PKR ${num.toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

/**
 * Determine price tier for visual consistency
 * Handles the D-35 anomaly (24,000 PKR bulk price)
 */
function getPriceTier(priceStr) {
  const num = parseFloat(priceStr);
  if (num > 15000) return 'premium';
  if (num > 5000) return 'high';
  if (num > 3000) return 'mid';
  return 'standard';
}

/**
 * Main processing function.
 * Takes raw Shopify products array, returns cleaned, deduplicated collection.
 */
export function processProducts(rawProducts) {
  if (!rawProducts || !Array.isArray(rawProducts)) return [];
  
  // Step 1: Deduplicate by product ID
  const seenIds = new Set();
  const unique = [];
  
  for (const product of rawProducts) {
    if (seenIds.has(product.id)) continue;
    seenIds.add(product.id);
    unique.push(product);
  }
  
  // Step 2: Process each product
  return unique.map((product, index) => {
    const { description, features } = parseDescription(product.body_html);
    const sizeVariants = parseSizeVariants(product.body_html);
    const title = fixTitle(product.title);
    const categories = normalizeTags(product.tags);
    
    // Fix the broken handle for Product ID 8585494397113 (Baby basket P-26)
    let handle = product.handle;
    if (product.id === 8585494397113 || handle === 'baby-basket-p-39') {
      handle = generateHandle(title);
    }
    
    // Get price info
    const variant = product.variants?.[0];
    const price = variant?.price || '0';
    const available = variant?.available ?? true;
    const priceTier = getPriceTier(price);
    
    // For the D-35 anomaly (24,000 PKR), show per-piece pricing if size variants exist
    const isPremiumAnomaly = parseFloat(price) > 15000 && sizeVariants.length > 0;
    
    // Get images
    const images = (product.images || [])
      .sort((a, b) => a.position - b.position)
      .map(img => ({
        id: img.id,
        src: img.src,
        width: img.width,
        height: img.height,
      }));
    
    return {
      id: product.id,
      title,
      handle,
      description,
      features,
      sizeVariants,
      categories,
      price: formatPrice(price),
      priceRaw: parseFloat(price),
      priceTier,
      available,
      isPremiumAnomaly,
      images,
      index,
    };
  });
}
