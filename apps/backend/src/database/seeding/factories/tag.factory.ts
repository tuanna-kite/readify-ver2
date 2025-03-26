// apps/backend/src/seeding/factories/tag.factory.ts

import { faker } from '@faker-js/faker';
import { Repository } from 'typeorm';
import { Tag } from '../../../catalogs/tags/tag.entity';

/**
 * Tag categories that are relevant for an e-commerce catalog
 */
const TAG_CATEGORIES = [
  // Content/Format Tags
  [
    'Hardcover',
    'Paperback',
    'Ebook',
    'Audiobook',
    'Digital Download',
    'Print Edition',
  ],

  // Age/Audience Tags
  ['Children', 'Young Adult', 'Adult', 'All Ages', 'Beginner', 'Advanced'],

  // Genre Tags
  [
    'Fiction',
    'Non-Fiction',
    'Fantasy',
    'Science Fiction',
    'Mystery',
    'Thriller',
    'Romance',
    'Horror',
    'Biography',
    'History',
    'Self-Help',
    'Business',
  ],

  // Feature Tags
  [
    'Bestseller',
    'Award Winner',
    'Limited Edition',
    'Signed Copy',
    'Exclusive',
    'New Release',
    'Pre-order',
    'Sale',
  ],

  // Learning Tags
  [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Tutorial',
    'Guide',
    'Reference',
    'Textbook',
    'Workbook',
    'Certification',
  ],

  // Topic Tags
  [
    'Technology',
    'Programming',
    'Design',
    'Marketing',
    'Finance',
    'Health',
    'Wellness',
    'Cooking',
    'Travel',
    'Sports',
    'Art',
    'Music',
    'Photography',
  ],
];

/**
 * Creates tag data for seeding
 *
 * @param repository - The tag repository for checking existing slugs
 * @returns Tag data object
 */
export const tagFactory = async (
  repository: Repository<Tag>,
): Promise<Partial<Tag>> => {
  // Select a random tag from our predefined categories or generate a custom one
  const useCustomTag = Math.random() > 0.7; // 30% chance of custom tag
  let name: string;

  if (useCustomTag) {
    // Generate a custom tag name
    name = faker.word.words({ count: { min: 1, max: 3 } });
  } else {
    // Pick from predefined categories
    const categoryIndex = Math.floor(Math.random() * TAG_CATEGORIES.length);
    const tagIndex = Math.floor(
      Math.random() * TAG_CATEGORIES[categoryIndex].length,
    );
    name = TAG_CATEGORIES[categoryIndex][tagIndex];
  }

  // Generate a slug from the name
  let slug = generateSlug(name);

  // Check if slug exists and make it unique if needed
  const existingTag = await repository.findOne({ where: { slug } });
  if (existingTag) {
    // Add a random suffix to make the slug unique
    slug = `${slug}-${faker.string.alphanumeric(4).toLowerCase()}`;
  }

  return {
    name,
    slug,
  };
};

/**
 * Helper function to generate a slug from a name
 *
 * @param name - The name to convert to a slug
 * @returns A URL-friendly slug
 */
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

/**
 * Create multiple tags at once
 *
 * @param repository - Tag repository
 * @param count - Number of tags to create
 * @returns Array of tag data objects
 */
export const createMultipleTags = async (
  repository: Repository<Tag>,
  count: number,
): Promise<Partial<Tag>[]> => {
  const tags: Partial<Tag>[] = [];

  for (let i = 0; i < count; i++) {
    tags.push(await tagFactory(repository));
  }

  return tags;
};
