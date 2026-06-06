import { categoryMockData } from '../types/invitation';
import type { CategoryItem } from '../types/invitation';

export { categoryMockData };

// Canonical category keys matching the data layer
export const CATEGORY_KEYS = ['matrimonios', 'business', 'birthday', 'christmas', 'other'] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

// Spanish display labels for tabs and category cards
export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  matrimonios: 'Matrimonios',
  business: 'Negocios',
  birthday: 'Cumpleaños',
  christmas: 'Navidad',
  other: 'Otros',
};

/**
 * Converts a string to a URL-safe slug.
 * - NFD normalization strips combining diacritic marks (handles accented chars)
 * - Lowercase, replaces non-alphanumeric sequences with a single dash
 * - Trims leading/trailing dashes
 */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface IndexEntry {
  item: CategoryItem;
  categoryKey: string;
  slug: string;
}

/**
 * Build a slug -> invitation lookup index at module load time.
 * Collision resolution:
 *   1st collision: prefix with categoryKey (e.g. "matrimonios-elegante")
 *   2nd collision: append numeric suffix (e.g. "matrimonios-elegante-2")
 */
function buildInvitationIndex(): Map<string, IndexEntry> {
  const index = new Map<string, IndexEntry>();

  for (const categoryKey of CATEGORY_KEYS) {
    const items = categoryMockData[categoryKey] ?? [];
    for (const item of items) {
      let slug = slugify(item.title);

      if (index.has(slug)) {
        // Collision: prefix with category key
        slug = `${categoryKey}-${slugify(item.title)}`;
      }

      if (index.has(slug)) {
        // Second collision: append numeric suffix
        let suffix = 2;
        while (index.has(`${slug}-${suffix}`)) {
          suffix++;
        }
        slug = `${slug}-${suffix}`;
      }

      index.set(slug, { item, categoryKey, slug });
    }
  }

  return index;
}

export const invitationIndex: Map<string, IndexEntry> = buildInvitationIndex();

/**
 * Look up an invitation by its slug.
 * Returns undefined when the slug is not in the index.
 */
export function getInvitationBySlug(slug: string): IndexEntry | undefined {
  return invitationIndex.get(slug);
}

/**
 * Returns the canonical slug for a given category item.
 * Uses the pre-built index so the slug is guaranteed to be the same as the one
 * stored in the index (including any de-duplication prefix/suffix).
 */
export function slugForItem(categoryKey: string, item: CategoryItem): string {
  for (const [slug, entry] of invitationIndex) {
    if (entry.categoryKey === categoryKey && entry.item === item) {
      return slug;
    }
  }
  // Fallback: derive slug without guarantee of uniqueness
  return `${categoryKey}-${slugify(item.title)}`;
}
