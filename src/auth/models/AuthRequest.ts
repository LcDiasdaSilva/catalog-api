import { Request } from 'express';
import { User } from '../../users/entities/user.entities';

export interface AuthRequest extends Request {
  user: User;
}