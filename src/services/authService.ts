import { ConflictError } from '../errors/index.js';
import * as userRepository from '../repositories/userRepository.js';
import type { RegisterDto, SafeUser } from '../types/index.js';
import { hashPassword } from '../utils/password.js';

function toSafeUser(user: { id: string; email: string; name: string; createdAt: Date }): SafeUser {
  return { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt };
}

export async function register(data: RegisterDto): Promise<SafeUser> {
  const existing = await userRepository.findByEmail(data.email);
  if (existing) throw new ConflictError('Email already in use');

  const hashed = await hashPassword(data.password);
  const user = await userRepository.create({ email: data.email, password: hashed, name: data.name });

  return toSafeUser(user);
}
