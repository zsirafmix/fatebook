import { FateTheme } from './types';

/** Modern Heritage témák (docs/dizajnterv.md) */
export const THEMES: { id: FateTheme; label: string; desc: string; swatch: string[] }[] = [
  { id: 'classic', label: 'Classic', desc: 'Pergamen, erdőzöld, arany', swatch: ['#F5EFE3', '#243D35', '#C4A46C'] },
  { id: 'midnight', label: 'Midnight', desc: 'Sötétzöld, grafit, arany', swatch: ['#14201C', '#243D35', '#C4A46C'] },
  { id: 'sepia', label: 'Sepia', desc: 'Antik könyv, meleg barna', swatch: ['#EFE3CC', '#4A3421', '#C4A46C'] },
  { id: 'modern', label: 'Modern', desc: 'Fehér, minimalista', swatch: ['#FFFFFF', '#243D35', '#A6B5A0'] },
  { id: 'accessibility', label: 'Accessibility', desc: 'Magas kontraszt, nagy betűk', swatch: ['#FFFFFF', '#000000', '#8A6D2F'] },
];
