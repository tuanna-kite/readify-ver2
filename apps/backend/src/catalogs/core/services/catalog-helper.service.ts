import { Injectable } from '@nestjs/common';
import { vietnameseMap } from '../../../common/constants/vietnamese-map.constant';

@Injectable()
export class CatalogHelperService {
  /**
   * Helper method to generate a slug from a title with support for Vietnamese characters
   * and handling duplicates by adding a timestamp if needed.
   *
   * @param title - The title to convert to a slug
   * @param checkExisting - Optional function to check if a slug already exists
   * @returns A unique, URL-friendly slug
   */
  async generateSlug(
    title: string,
    checkExisting?: (slug: string) => Promise<boolean>,
  ): Promise<string> {
    // Normalize and convert to lowercase
    let normalizedTitle = title.toLowerCase();

    // Replace Vietnamese characters with their Latin equivalents
    for (const [vietnameseChar, latinChar] of Object.entries(vietnameseMap)) {
      normalizedTitle = normalizedTitle.replace(
        new RegExp(vietnameseChar, 'g'),
        latinChar,
      );
    }

    // Generate basic slug - replace non-alphanumeric with hyphens and trim
    let slug = normalizedTitle
      .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
      .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
      .substring(0, 100); // Limit length to 100 chars

    // If no function to check for duplicates, return the slug as is
    if (!checkExisting) {
      return slug;
    }

    // Check if the slug already exists
    const slugExists = await checkExisting(slug);

    // If slug doesn't exist, return it
    if (!slugExists) {
      return slug;
    }

    // If slug exists, generate a unique version by adding timestamp
    const timestamp = Date.now().toString(36); // Convert timestamp to base-36 to make it shorter

    // If the slug is already long, truncate it to make room for the timestamp
    if (slug.length > 90) {
      slug = slug.substring(0, 90);
    }

    // Add timestamp to make it unique
    return `${slug}-${timestamp}`;
  }
}
