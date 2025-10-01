import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { DataSource } from 'typeorm';
import User from '../../identity/users/user.entity';
import { ERole } from '../../identity/auth/enums/role.enum';
import { HashingProvider } from '../../identity/auth/providers/hashing.provider';

async function seedAdmin() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);
  const hashingProvider = app.get(HashingProvider);

  try {
    const userRepo = dataSource.getRepository(User);

    const email = process.env.ADMIN_EMAIL || 'admin@readify.local';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123456';
    const firstName = process.env.ADMIN_FIRST_NAME || 'System';
    const lastName = process.env.ADMIN_LAST_NAME || 'Admin';

    const existing = await userRepo.findOne({ where: { email } });
    if (existing) {
      console.log(`[admin.seed] Admin already exists with email ${email}`);
      await app.close();
      return;
    }

    const hashed = await hashingProvider.hashPassword(password);

    const admin = userRepo.create({
      firstName,
      lastName,
      email,
      password: hashed,
      role: ERole.ADMIN,
      emailVerified: true,
    });

    await userRepo.save(admin);
    console.log(`[admin.seed] Admin created with email ${email}`);
  } catch (err) {
    console.error('[admin.seed] Failed to seed admin:', err);
    process.exitCode = 1;
  } finally {
    await app.close();
  }
}

seedAdmin()
  .then(() => process.exit())
  .catch(() => process.exit(1));


