/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import accordionFaqParser from './parsers/accordion-faq.js';
import cardsStepsParser from './parsers/cards-steps.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import columnsGalleryParser from './parsers/columns-gallery.js';
import heroCtaParser from './parsers/hero-cta.js';
import heroFeatureParser from './parsers/hero-feature.js';
import tabsActivityParser from './parsers/tabs-activity.js';
import tickerStripParser from './parsers/ticker-strip.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/wknd-adventures-cleanup.js';
import sectionsTransformer from './transformers/wknd-adventures-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'WKND Adventures homepage with hero, featured story, activity tabs, ticker strip, content sections, FAQ accordion, process steps, image gallery, and CTA sections',
  urls: [
    'https://wknd-adventures.com/',
  ],
  blocks: [
    {
      name: 'hero-feature',
      instances: ['#main-content > section.hero-section.hero-section--full'],
    },
    {
      name: 'columns-feature',
      instances: ['#main-content > section.section.secondary-section:nth-of-type(2) .featured-article'],
    },
    {
      name: 'tabs-activity',
      instances: ['#main-content > section.section:nth-of-type(3) .tab-container'],
    },
    {
      name: 'ticker-strip',
      instances: ['#main-content > div.ticker-strip'],
    },
    {
      name: 'accordion-faq',
      instances: ['#main-content > section.section:nth-of-type(5) .faq-list'],
    },
    {
      name: 'cards-steps',
      instances: ['#main-content > section.section.secondary-section:nth-of-type(6) .editorial-index'],
    },
    {
      name: 'columns-gallery',
      instances: ['#main-content > section.section.inverse-section:nth-of-type(7) .grid-layout.grid-images'],
    },
    {
      name: 'hero-cta',
      instances: ['#main-content > section.section.accent-section'],
    },
  ],
  sections: [
    { id: 'rc2', name: 'section-hero', selector: '#main-content > section.hero-section.hero-section--full', style: null, blocks: ['hero-feature'], defaultContent: [] },
    { id: 'rc3', name: 'section-featured', selector: '#main-content > section.section.secondary-section:nth-of-type(2)', style: 'secondary', blocks: ['columns-feature'], defaultContent: [] },
    { id: 'rc4', name: 'section-activities', selector: '#main-content > section.section:nth-of-type(3)', style: null, blocks: ['tabs-activity'], defaultContent: ['#main-content > section.section:nth-of-type(3) .section-heading h2'] },
    { id: 'rc5', name: 'section-ticker', selector: '#main-content > div.ticker-strip', style: null, blocks: ['ticker-strip'], defaultContent: [] },
    { id: 'rc6', name: 'section-start-here', selector: '#main-content > section.section.inverse-section:nth-of-type(4)', style: 'inverse', blocks: [], defaultContent: ['#main-content > section.section.inverse-section:nth-of-type(4) .container'] },
    { id: 'rc7', name: 'section-quick-answers', selector: '#main-content > section.section:nth-of-type(5)', style: null, blocks: ['accordion-faq'], defaultContent: ['#main-content > section.section:nth-of-type(5) .section-heading h2'] },
    { id: 'rc8', name: 'section-how-we-work', selector: '#main-content > section.section.secondary-section:nth-of-type(6)', style: 'secondary', blocks: ['cards-steps'], defaultContent: ['#main-content > section.section.secondary-section:nth-of-type(6) .section-heading h2'] },
    { id: 'rc9', name: 'section-in-the-field', selector: '#main-content > section.section.inverse-section:nth-of-type(7)', style: 'inverse', blocks: ['columns-gallery'], defaultContent: ['#main-content > section.section.inverse-section:nth-of-type(7) .section-heading'] },
    { id: 'rc10', name: 'section-cta', selector: '#main-content > section.section.accent-section', style: null, blocks: ['hero-cta'], defaultContent: [] },
  ],
};

// PARSER REGISTRY
const parsers = {
  'hero-feature': heroFeatureParser,
  'columns-feature': columnsFeatureParser,
  'tabs-activity': tabsActivityParser,
  'ticker-strip': tickerStripParser,
  'accordion-faq': accordionFaqParser,
  'cards-steps': cardsStepsParser,
  'columns-gallery': columnsGalleryParser,
  'hero-cta': heroCtaParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    // 1. beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // Already replaced by earlier parser
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform transformers (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path (root path "/" maps to "/index")
    const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath || '/index');

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
