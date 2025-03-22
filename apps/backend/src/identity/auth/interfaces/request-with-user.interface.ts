import { Request } from 'express';
import User from '../../users/user.entity';

export interface IRequestWithUser extends Request {
  user?: Omit<User, 'password'>;
}
