import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import User from '../user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, In, Repository } from 'typeorm';
import { HashingProvider } from '../../auth/providers/hashing.provider';
import { CreateUserDto } from '../dto/create-user.dto';
import { EmailQueueService } from '../../../common/modules/email/queue/email-queue.service';

@Injectable()
export class UsersService {
  /**
   * Constructor: Injects required dependencies.
   *
   * @param usersRepository - The repository for user entity operations.
   * @param hashingProvider - The service responsible for password hashing.
   * @param emailQueueService - The service responsible for sending email via queue.
   */
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @Inject(forwardRef(() => HashingProvider))
    private readonly hashingProvider: HashingProvider,
    private readonly emailQueueService: EmailQueueService,
  ) {}

  async findOneBy(where: FindOptionsWhere<User>): Promise<User | null> {
    return this.usersRepository.findOne({ where });
  }

  /**
   * Finds a user by ID.
   *
   * @param id - The UUID of the user to retrieve.
   * @returns The user object.
   * @throws NotFoundException if the user is not found.
   * @throws RequestTimeoutException if there is a database query error.
   */
  public async findOneById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  /**
   * Finds a user by email.
   *
   * @param email - The email address of the user.
   * @returns The user object.
   * @throws NotFoundException if the user is not found.
   * @throws RequestTimeoutException if the query fails.
   */
  public async findOneByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findOneBy({ email });
    if (!user) {
      throw new NotFoundException('User does not exist');
    }
    return user;
  }

  /**
   * Creates a new user with hashed password.
   * Sends verification email via queue.
   *
   * @param createUserDto - DTO containing user's registration data.
   * @returns The newly created user.
   * @throws BadRequestException if the user already exists.
   * @throws RequestTimeoutException if DB or hashing operation fails.
   */
  public async createUser(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.usersRepository.findOneBy({
      email: createUserDto.email,
    });

    if (existingUser) {
      throw new BadRequestException('There is already a user with this email');
    }

    const hashedPassword = await this.hashingProvider.hashPassword(
      createUserDto.password,
    );

    const newUser = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    try {
      return await this.usersRepository.save(newUser);
    } catch (err) {
      throw new RequestTimeoutException(err);
    }
  }

  /**
   * Finds multiple users by an array of user IDs.
   *
   * @param ids - An array of user UUIDs.
   * @returns An array of users matching the IDs.
   */
  public async findManyByIds(ids: string[]): Promise<User[]> {
    return this.usersRepository.find({
      where: { id: In(ids) },
    });
  }

  /**
   * Verifies a user's email by setting `emailVerified` to true.
   *
   * @param id - The user's ID.
   * @param email - The user's email.
   * @returns The updated user with emailVerified set to true.
   * @throws NotFoundException if the user is not found.
   */
  public async verifyEmail(id: string, email: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id, email } });

    if (!user) {
      throw new NotFoundException('Not found');
    }

    user.emailVerified = true;
    return this.usersRepository.save(user);
  }

  /**
   * Changes the password of a user.
   */
  public async changePassword(
    id: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await this.hashingProvider.comparePassword(
      currentPassword,
      user.password,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('Old password is incorrect');
    }

    user.password = await this.hashingProvider.hashPassword(newPassword);
    return this.usersRepository.save(user);
  }

  /**
   * Updates a user's information.
   */
  public async updateUser(id: string, userData: Partial<User>): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    Object.assign(user, userData);
    return this.usersRepository.save(user);
  }

  // Add admin delete user
  public async deleteUser(id: string): Promise<boolean> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.usersRepository.remove(user);
    return true;
  }
}
