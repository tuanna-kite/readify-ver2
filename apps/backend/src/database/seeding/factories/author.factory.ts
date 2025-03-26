import { faker } from '@faker-js/faker';
import { Author } from '../../../catalogs/authors/entities/author.entity';
import { Repository } from 'typeorm';
import { generateUniqueSlug } from '../../../common/utils/generate-unique-slug.util';

export async function authorFactory(
  authorRepo: Repository<Author>,
): Promise<Author> {
  const author = new Author();
  author.name = faker.person.fullName();
  author.slug = await generateUniqueSlug(author.name, authorRepo);
  author.introduction = faker.lorem.paragraph();
  author.email = faker.internet.email();
  author.facebookProfile = faker.internet.url();
  author.youtubeProfile = faker.internet.url();
  return author;
}
