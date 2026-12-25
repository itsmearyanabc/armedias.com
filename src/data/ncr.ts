// Delhi NCR pages added in the December 2026 SEO project (docs/delhi-ncr-seo-2026-12-25/).
// Delhi pages render at /locations/delhi/<slug>/, the others at /locations/india/<city>/<slug>/,
// all through src/components/NcrPage.astro. The six original Delhi pages stay in delhi.ts.
//
// Content rules (the same as dubai.ts):
// - One page per search intent. Before adding a page, check that no other page targets it.
// - Every section heading is a question a buyer asks; the first sentence answers it.
// - Only real facts: our own projects, and published prices with their source and date.
//   No invented numbers, reviews, certifications or offices. Our one office is in Kirti Nagar.
// - Published prices sit in a closed panel, not in the main text.
import { ncrDelhiPages } from './ncr-delhi';
import { ncrSoftwarePages } from './ncr-software';
import { ncrCityPages } from './ncr-cities';

export interface NcrSource { publisher: string; title: string; url: string; date: string }

export type NcrCity = 'delhi' | 'noida' | 'gurgaon';

export interface NcrPage {
  city: NcrCity;
  slug: string;
  /** services.ts slug this page belongs to */
  service: string;
  /** Short label for links, without the city */
  name: string;
  /** industries.ts slug this page is about, linked from the page */
  industry?: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Phrase in the H1 that gets the orange underline */
  accent: string;
  /** The direct answer under the H1 */
  answer: string;
  buildsTitle: string;
  builds: { t: string; d: string }[];
  sections: { h: string; p: string[]; list?: string[] }[];
  /** Comparison or reference table, shown after the section with this index */
  table?: { after: number; title: string; head: string[]; rows: string[][] };
  prices?: { intro: string; rows: { label: string; range: string }[]; drivers: string[]; sources: NcrSource[]; guide?: { href: string; label: string } };
  /** Case study slugs from projects.ts */
  projects: string[];
  faqs: { q: string; a: string }[];
  /** Closely related pages worth reading next */
  next: { href: string; label: string }[];
}

export const ncrCityInfo: Record<NcrCity, { name: string; hub: string; hubLabel: string }> = {
  delhi: { name: 'Delhi', hub: '/locations/delhi/', hubLabel: 'IT and software company in Delhi' },
  noida: { name: 'Noida', hub: '/locations/india/noida/', hubLabel: 'IT and software company in Noida' },
  gurgaon: { name: 'Gurgaon', hub: '/locations/india/gurgaon/', hubLabel: 'IT and software company in Gurgaon' },
};

export const ncrPages: NcrPage[] = [...ncrDelhiPages, ...ncrSoftwarePages, ...ncrCityPages];
export const ncrPath = (p: NcrPage) => `${ncrCityInfo[p.city].hub}${p.slug}/`;
export const ncrPagesForCity = (city: string) => ncrPages.filter((p) => p.city === city);
export const ncrPagesForService = (service: string) => ncrPages.filter((p) => p.service === service);
