import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { LoginDto, RegisterDto } from '../entities/dto';
import { AuthResponse } from '../entities/types';
import { authModel } from '../models/auth.model';

export const authService = {
  async register(dto: RegisterDto) {
    const existing = await authModel.findUserByEmail(dto.email);
    if (existing) throw new Error('Email already registered');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    return authModel.createUser({
      email: dto.email,
      password: hashedPassword,
      firstName: dto.firstName,
      phone: dto.phone,
    });
  },

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await authModel.findUserByEmail(dto.email);
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const accessToken = jwt.sign({ sub: user.id, email: user.email }, env.jwtSecret, { expiresIn: '1d' });
    return {
      accessToken,
      user: { id: user.id, email: user.email, firstName: user.firstName, phone: user.phone },
    };
  },
};
