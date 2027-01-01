import {
  BadgeDollarSign,
  ChartColumn,
  Image as ImageIcon,
  Images,
  LayoutGrid,
  Megaphone,
  PanelBottom,
  PanelsTopLeft,
  Quote,
  Sparkles,
  Type,
} from 'lucide-react';
import type { Block, BlockDefinition, BlockProps, BlockType, FieldDef, Site } from '../types';
import { newId } from '../lib/id';

export const SAMPLE_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
  gallery: [
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1000&q=80',
  ],
};

const padField: FieldDef = {
  key: 'paddingY',
  label: 'Space top & bottom',
  type: 'range',
  min: 16,
  max: 140,
  step: 4,
};

const paintFields: FieldDef[] = [
  { key: 'bg', label: 'Background', type: 'color' },
  { key: 'text', label: 'Text color', type: 'color' },
  { key: 'accent', label: 'Accent color', type: 'color' },
];

export const BLOCK_DEFINITIONS: Record<BlockType, BlockDefinition> = {
  navbar: {
    type: 'navbar',
    label: 'Navbar',
    description: 'Logo, links and a call to action at the top.',
    icon: PanelsTopLeft,
    category: 'Layout',
    defaults: {
      logo: 'Northstar',
      links: 'Work, Services, Stories, Contact',
      buttonLabel: 'Start a project',
      buttonUrl: '#contact',
      bg: '#F7F4EE',
      text: '#171717',
      accent: '#E8552D',
    },
    content: [
      { key: 'logo', label: 'Logo text', type: 'text', placeholder: 'Your brand' },
      {
        key: 'links',
        label: 'Links',
        type: 'text',
        placeholder: 'Work, Services, Contact',
        hint: 'Separate links with commas. Each link scrolls to the matching section.',
      },
      { key: 'buttonLabel', label: 'Button label', type: 'text', placeholder: 'Get started' },
      { key: 'buttonUrl', label: 'Button link', type: 'text', placeholder: '#contact' },
    ],
    style: paintFields,
  },

  hero: {
    type: 'hero',
    label: 'Hero',
    description: 'A bold opening section with headline, buttons and image.',
    icon: Sparkles,
    category: 'Layout',
    defaults: {
      eyebrow: 'Independent digital studio',
      title: 'Websites that feel as good as they look.',
      description:
        'Northstar is a small team of designers and developers. We turn ambitious ideas into fast, thoughtful websites that people remember.',
      primaryLabel: 'See our work',
      primaryUrl: '#work',
      secondaryLabel: 'Book an intro call',
      secondaryUrl: '#contact',
      note: 'Booking new projects for spring 2027',
      image: SAMPLE_IMAGES.hero,
      layout: 'split',
      bg: '#F7F4EE',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 76,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text', placeholder: 'Independent studio' },
      { key: 'title', label: 'Headline', type: 'textarea', rows: 2 },
      { key: 'description', label: 'Description', type: 'textarea', rows: 3 },
      { key: 'primaryLabel', label: 'Main button label', type: 'text' },
      { key: 'primaryUrl', label: 'Main button link', type: 'text', placeholder: '#work' },
      { key: 'secondaryLabel', label: 'Second button label', type: 'text' },
      { key: 'secondaryUrl', label: 'Second button link', type: 'text', placeholder: '#contact' },
      { key: 'note', label: 'Small note under buttons', type: 'text' },
      { key: 'image', label: 'Image', type: 'image' },
      {
        key: 'layout',
        label: 'Layout',
        type: 'select',
        options: [
          { label: 'Split — text beside image', value: 'split' },
          { label: 'Centered — text above image', value: 'center' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  features: {
    type: 'features',
    label: 'Features',
    description: 'Three (or more) cards that explain what you offer.',
    icon: LayoutGrid,
    category: 'Layout',
    defaults: {
      eyebrow: 'What we do',
      title: 'One team, from first sketch to final launch.',
      description:
        'No handoffs. No account managers playing telephone. Just senior people close to the work.',
      items: [
        {
          title: 'Strategy that sharpens',
          text: 'We get to the heart of your offer, your audience and the one idea your site needs to own.',
        },
        {
          title: 'Design with character',
          text: 'Distinctive, considered interfaces built around your brand. Never a template in disguise.',
        },
        {
          title: 'Build that flies',
          text: 'Clean, accessible code with the speed and flexibility to grow with you long after launch.',
        },
      ],
      bg: '#FFFFFF',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 88,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2 },
      { key: 'description', label: 'Description', type: 'textarea', rows: 3 },
      {
        key: 'items',
        label: 'Cards',
        type: 'list',
        itemLabel: 'Feature',
        addLabel: 'Add feature',
        newItem: {
          title: 'New feature',
          text: 'Say what makes this part of your offer special.',
        },
        itemFields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'text', label: 'Text', type: 'textarea', rows: 3 },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  gallery: {
    type: 'gallery',
    label: 'Gallery',
    description: 'A clean grid of images with captions.',
    icon: Images,
    category: 'Layout',
    defaults: {
      eyebrow: 'Selected work',
      title: 'Recent launches we are proud of.',
      description: 'A few recent projects for teams who care about the details.',
      images: [
        { url: SAMPLE_IMAGES.gallery[0], caption: 'Juniper Health — Brand & website' },
        { url: SAMPLE_IMAGES.gallery[1], caption: 'Fieldnote — Product launch' },
        { url: SAMPLE_IMAGES.gallery[2], caption: 'Atlas Coffee — Online store' },
      ],
      bg: '#F7F4EE',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 88,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2 },
      { key: 'description', label: 'Description', type: 'textarea', rows: 2 },
      {
        key: 'images',
        label: 'Images',
        type: 'list',
        itemLabel: 'Image',
        addLabel: 'Add image',
        newItem: { url: SAMPLE_IMAGES.gallery[3], caption: 'New project' },
        itemFields: [
          { key: 'url', label: 'Image URL', type: 'image' },
          { key: 'caption', label: 'Caption', type: 'text' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  footer: {
    type: 'footer',
    label: 'Footer',
    description: 'Closing section with links, email and copyright.',
    icon: PanelBottom,
    category: 'Layout',
    defaults: {
      logo: 'Northstar',
      tagline: 'An independent digital studio for brands that want to be remembered.',
      links: 'Work, Services, Stories, Contact',
      email: 'hello@northstar.studio',
      copyright: '© 2027 Northstar Studio. All rights reserved.',
      bg: '#0F0F0F',
      text: '#FAF7F0',
      accent: '#FF7A4D',
      paddingY: 52,
    },
    content: [
      { key: 'logo', label: 'Logo text', type: 'text' },
      { key: 'tagline', label: 'Short description', type: 'textarea', rows: 2 },
      {
        key: 'links',
        label: 'Links',
        type: 'text',
        hint: 'Separate links with commas. Each link scrolls to the matching section.',
      },
      { key: 'email', label: 'Email address', type: 'text', placeholder: 'hello@example.com' },
      { key: 'copyright', label: 'Copyright line', type: 'text' },
    ],
    style: [...paintFields, padField],
  },

  text: {
    type: 'text',
    label: 'Text',
    description: 'A heading with paragraphs of text.',
    icon: Type,
    category: 'Content',
    defaults: {
      eyebrow: 'Our approach',
      heading: 'Small team. Senior people. Zero handoffs.',
      body: 'We keep our studio deliberately small so every project gets real attention from the people doing the work.\n\nThat means fewer meetings, faster decisions and a website that sounds like you — not like a template.',
      align: 'left',
      bg: '#F7F4EE',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 80,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'heading', label: 'Heading', type: 'textarea', rows: 2 },
      {
        key: 'body',
        label: 'Body text',
        type: 'textarea',
        rows: 5,
        hint: 'Leave a blank line to start a new paragraph.',
      },
      {
        key: 'align',
        label: 'Alignment',
        type: 'select',
        options: [
          { label: 'Left', value: 'left' },
          { label: 'Centered', value: 'center' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  image: {
    type: 'image',
    label: 'Image',
    description: 'A single large image with an optional caption.',
    icon: ImageIcon,
    category: 'Content',
    defaults: {
      url: SAMPLE_IMAGES.hero,
      alt: 'Abstract artwork with soft flowing shapes',
      caption: 'A little detail from our latest project.',
      ratio: '4 / 3',
      rounded: '24',
      bg: '#FFFFFF',
      accent: '#E8552D',
      paddingY: 48,
    },
    content: [
      { key: 'url', label: 'Image URL', type: 'image' },
      { key: 'alt', label: 'Image description', type: 'text', placeholder: 'Describe the image' },
      { key: 'caption', label: 'Caption', type: 'text' },
      {
        key: 'ratio',
        label: 'Crop',
        type: 'select',
        options: [
          { label: 'Original ratio', value: 'auto' },
          { label: 'Wide — 16:9', value: '16 / 9' },
          { label: 'Classic — 4:3', value: '4 / 3' },
          { label: 'Square — 1:1', value: '1 / 1' },
        ],
      },
      {
        key: 'rounded',
        label: 'Corner roundness',
        type: 'select',
        options: [
          { label: 'Sharp', value: '0' },
          { label: 'Soft', value: '12' },
          { label: 'Rounded', value: '24' },
          { label: 'Extra round', value: '36' },
        ],
      },
    ],
    style: [
      { key: 'bg', label: 'Background', type: 'color' },
      { key: 'accent', label: 'Accent color', type: 'color' },
      padField,
    ],
  },

  stats: {
    type: 'stats',
    label: 'Stats',
    description: 'Big numbers that build trust at a glance.',
    icon: ChartColumn,
    category: 'Content',
    defaults: {
      items: [
        { value: '40+', label: 'Products shipped' },
        { value: '9 yrs', label: 'Independent studio' },
        { value: '12', label: 'Design awards' },
        { value: '96%', label: 'Clients who return' },
      ],
      bg: '#171717',
      text: '#FAF7F0',
      accent: '#FF7A4D',
      paddingY: 52,
    },
    content: [
      {
        key: 'items',
        label: 'Numbers',
        type: 'list',
        itemLabel: 'Stat',
        addLabel: 'Add stat',
        newItem: { value: '100+', label: 'Happy customers' },
        itemFields: [
          { key: 'value', label: 'Number', type: 'text' },
          { key: 'label', label: 'Label', type: 'text' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  testimonials: {
    type: 'testimonials',
    label: 'Testimonials',
    description: 'Quotes from customers in a tidy card grid.',
    icon: Quote,
    category: 'Content',
    defaults: {
      eyebrow: 'Kind words',
      title: 'Good people say nice things.',
      items: [
        {
          quote:
            'Northstar took a vague idea and gave it a clear voice. The new site doubled our demo requests in six weeks.',
          name: 'Maya Chen',
          role: 'Founder, Juniper Health',
        },
        {
          quote:
            'They are the rare studio that cares as much about load time as line height. Working with them felt like an extension of our team.',
          name: 'Daniel Okafor',
          role: 'Head of Product, Fieldnote',
        },
        {
          quote:
            'Our customers keep telling us how good the site feels. That never happened with our old one.',
          name: 'Sofia Marlow',
          role: 'Co-founder, Atlas Coffee',
        },
      ],
      bg: '#FFFFFF',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 88,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2 },
      {
        key: 'items',
        label: 'Quotes',
        type: 'list',
        itemLabel: 'Quote',
        addLabel: 'Add quote',
        newItem: {
          quote: 'They made the whole process feel easy. We could not be happier with the result.',
          name: 'Alex Morgan',
          role: 'Founder, New Company',
        },
        itemFields: [
          { key: 'quote', label: 'Quote', type: 'textarea', rows: 3 },
          { key: 'name', label: 'Name', type: 'text' },
          { key: 'role', label: 'Role or company', type: 'text' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },

  cta: {
    type: 'cta',
    label: 'Call to action',
    description: 'A bold closing banner with a button.',
    icon: Megaphone,
    category: 'Convert',
    defaults: {
      eyebrow: "Let's talk",
      title: "Have a project in mind? Let's make it real.",
      description: "Tell us a little about what you're building. We'll come back within two working days with honest thoughts and next steps.",
      buttonLabel: 'Start a project',
      buttonUrl: 'mailto:hello@northstar.studio',
      note: 'No pitch decks. Just a good conversation.',
      bg: '#171717',
      text: '#FAF7F0',
      accent: '#FF7A4D',
      paddingY: 84,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2 },
      { key: 'description', label: 'Description', type: 'textarea', rows: 3 },
      { key: 'buttonLabel', label: 'Button label', type: 'text' },
      { key: 'buttonUrl', label: 'Button link', type: 'text', placeholder: 'mailto:hello@example.com' },
      { key: 'note', label: 'Small note under button', type: 'text' },
    ],
    style: [...paintFields, padField],
  },

  pricing: {
    type: 'pricing',
    label: 'Pricing',
    description: 'Three plans side by side, with one highlighted.',
    icon: BadgeDollarSign,
    category: 'Convert',
    defaults: {
      eyebrow: 'Simple pricing',
      title: 'Plans that grow with you.',
      description: 'Start small, switch or cancel any time. Every plan includes friendly support.',
      items: [
        {
          name: 'Starter',
          price: '$0',
          period: 'forever',
          description: 'For side projects and first ideas.',
          features: '1 website\nBondify subdomain\nCommunity support',
          buttonLabel: 'Start free',
          featured: false,
        },
        {
          name: 'Studio',
          price: '$24',
          period: 'per month',
          description: 'For freelancers and small teams.',
          features: '10 websites\nCustom domain\nRemove Bondify badge\nPriority support',
          buttonLabel: 'Choose Studio',
          featured: true,
        },
        {
          name: 'Scale',
          price: '$79',
          period: 'per month',
          description: 'For agencies and growing brands.',
          features: 'Unlimited websites\nTeam workspace\nAdvanced analytics\nDedicated manager',
          buttonLabel: 'Choose Scale',
          featured: false,
        },
      ],
      bg: '#F7F4EE',
      text: '#171717',
      accent: '#E8552D',
      paddingY: 88,
    },
    content: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2 },
      { key: 'description', label: 'Description', type: 'textarea', rows: 2 },
      {
        key: 'items',
        label: 'Plans',
        type: 'list',
        itemLabel: 'Plan',
        addLabel: 'Add plan',
        newItem: {
          name: 'New plan',
          price: '$49',
          period: 'per month',
          description: 'A short line about who this plan is for.',
          features: 'Feature one\nFeature two\nFeature three',
          buttonLabel: 'Get started',
          featured: false,
        },
        itemFields: [
          { key: 'name', label: 'Plan name', type: 'text' },
          { key: 'price', label: 'Price', type: 'text' },
          { key: 'period', label: 'Billing period', type: 'text' },
          { key: 'description', label: 'Short description', type: 'textarea', rows: 2 },
          {
            key: 'features',
            label: 'Features',
            type: 'textarea',
            rows: 4,
            hint: 'Put one feature on each line.',
          },
          { key: 'buttonLabel', label: 'Button label', type: 'text' },
          { key: 'featured', label: 'Highlight this plan', type: 'toggle' },
        ],
      },
    ],
    style: [...paintFields, padField],
  },
};

export const BLOCK_LIST: BlockDefinition[] = [
  BLOCK_DEFINITIONS.navbar,
  BLOCK_DEFINITIONS.hero,
  BLOCK_DEFINITIONS.features,
  BLOCK_DEFINITIONS.gallery,
  BLOCK_DEFINITIONS.footer,
  BLOCK_DEFINITIONS.text,
  BLOCK_DEFINITIONS.image,
  BLOCK_DEFINITIONS.stats,
  BLOCK_DEFINITIONS.testimonials,
  BLOCK_DEFINITIONS.cta,
  BLOCK_DEFINITIONS.pricing,
];

export const CATEGORY_ORDER: BlockDefinition['category'][] = ['Layout', 'Content', 'Convert'];

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function createBlock(type: BlockType, overrides: BlockProps = {}): Block {
  const def = BLOCK_DEFINITIONS[type];
  return {
    id: newId(),
    type,
    props: { ...clone(def.defaults), ...clone(overrides) },
  };
}

export function createStarterSite(): Site {
  return {
    name: 'Northstar Studio',
    font: 'modern',
    blocks: [
      createBlock('navbar'),
      createBlock('hero'),
      createBlock('features'),
      createBlock('gallery'),
      createBlock('testimonials'),
      createBlock('cta'),
      createBlock('footer'),
    ],
  };
}

export function createBlankSite(): Site {
  return { name: 'Untitled site', font: 'modern', blocks: [] };
}
