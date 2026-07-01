import { ConflictError, UnauthorizedError } from '../errors/index.js';
import * as userRepository from '../repositories/userRepository.js';
import type { LoginDto, RegisterDto, SafeUser } from '../types/index.js';
import { comparePassword, hashPassword } from '../utils/password.js';
import { signToken } from '../utils/jwt.js';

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

export async function login(data: LoginDto): Promise<{ token: string }> {
  const user = await userRepository.findByEmail(data.email);
  if (!user) throw new UnauthorizedError('Invalid credentials');

  const isValid = await comparePassword(data.password, user.password);
  if (!isValid) throw new UnauthorizedError('Invalid credentials');

  const token = signToken({ id: user.id, email: user.email });
  return { token };
}
