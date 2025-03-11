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
import { In, Repository } from 'typeorm';
import { HashingProvider } from '../../auth/providers/hashing.provider';
import { CreateUserDto } from '../dto/create-user.dto';
import { EmailQueueService } from '../../../common/modules/email/queue/email-queue.service';

@Injectable()
export class UsersService {
  /**
   * Constructor: Injects required dependencies.
   *
   * @param {Repository<User>} usersRepository - The repository for user entity operations.
   * @param {HashingProvider} hashingProvider - The service responsible for password hashing.
   * @param {EmailQueueService} emailQueueService - The email service to send email
   */
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @Inject(forwardRef(() => HashingProvider))
    private readonly hashingProvider: HashingProvider,
    private readonly emailQueueService: EmailQueueService,
  ) {}

  /**
   * Retrieves a user by their unique ID.
   *
   * @param {string} id - The unique identifier of the user.
   * @returns {Promise<User>} - The user object if found.
   *
   * @throws {NotFoundException} - If the user does not exist.
   * @throws {RequestTimeoutException} - If the database query fails.
   */
  public findOneById = async (id: string): Promise<User> => {
    let user: User | null;

    try {
      user = await this.usersRepository.findOne({ where: { id } });
    } catch (error) {
      console.log('Users findOneById: ', error);
      throw new RequestTimeoutException(
        'Unable to process your request at this time',
      );
    }

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  };

  /**
   * Finds a user by their email address.
   *
   * @param {string} email - The email address of the user.
   * @returns {Promise<User>} - The user object if found.
   *
   * @throws {NotFoundException} - If no user is found with the provided email.
   * @throws {RequestTimeoutException} - If the database query fails.
   */
  public async findOneByEmail(email: string): Promise<User> {
    let user: User | null;
    try {
      user = await this.usersRepository.findOneBy({
        email,
      });
    } catch (err) {
      throw new RequestTimeoutException(err);
    }

    if (!user) {
      throw new NotFoundException('User does not exist');
    }

    return user;
  }

  /**
   * Creates a new user with a hashed password.
   *
   * @param {CreateUserDto} createUserDto - The data transfer object containing user details.
   * @returns {Promise<User>} - The newly created user.
   *
   * @throws {BadRequestException} - If a user with the given email already exists.
   * @throws {RequestTimeoutException} - If the database operation fails.
   */
  public async createUser(createUserDto: CreateUserDto): Promise<User> {
    // Check is user exists with the same email
    let existingUser: User | null;

    // Handle Exception
    try {
      existingUser = await this.usersRepository.findOneBy({
        email: createUserDto.email,
      });
    } catch (err) {
      console.log(err);
      throw new RequestTimeoutException(
        'Unable to process your request at this time',
      );
    }

    // Throw Exception when user existed
    if (existingUser) {
      throw new BadRequestException('There is already a user with this email');
    }

    // Create new user and return info
    let newUser = this.usersRepository.create({
      ...createUserDto,
      password: await this.hashingProvider.hashPassword(createUserDto.password),
    });

    try {
      newUser = await this.usersRepository.save(newUser);
    } catch (err) {
      throw new RequestTimeoutException(err);
    }

    await this.emailQueueService.addEmailToQueue(
      newUser.email,
      'Verify Your Email',
      'welcome',
      { email: newUser.email },
    );

    return newUser;
  }

  public async findManyByIds(ids: string[]): Promise<User[]> {
    return await this.usersRepository.find({
      where: {
        id: In(ids),
      },
    });
  }

  public async verifyEmail(id: string, email: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id, email } });

    if (!user) {
      throw new NotFoundException('Not found');
    }

    user.emailVerified = true;
    return await this.usersRepository.save(user);
  }
}
