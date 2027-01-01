import type { LucideIcon } from 'lucide-react';

export type BlockType =
  | 'navbar'
  | 'hero'
  | 'features'
  | 'text'
  | 'image'
  | 'gallery'
  | 'stats'
  | 'testimonials'
  | 'pricing'
  | 'cta'
  | 'footer';

export type SiteFont = 'modern' | 'editorial' | 'minimal';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'color'
  | 'select'
  | 'range'
  | 'toggle'
  | 'image'
  | 'list';

export interface FieldOption {
  label: string;
  value: string;
}

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  hint?: string;
  options?: FieldOption[];
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  itemLabel?: string;
  itemFields?: FieldDef[];
  addLabel?: string;
  newItem?: Record<string, unknown>;
}

export type BlockProps = Record<string, any>;

export interface BlockDefinition {
  type: BlockType;
  label: string;
  description: string;
  icon: LucideIcon;
  category: 'Layout' | 'Content' | 'Convert';
  defaults: BlockProps;
  content: FieldDef[];
  style: FieldDef[];
}

export interface Block {
  id: string;
  type: BlockType;
  props: BlockProps;
}

export interface Site {
  name: string;
  font: SiteFont;
  blocks: Block[];
}

export type Device = 'desktop' | 'tablet' | 'mobile';
