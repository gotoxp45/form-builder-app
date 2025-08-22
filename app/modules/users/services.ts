import connectDB from '@/server/mongodb';
import { User } from '@/server/models';
import { generateServerSideId } from '@/utils/id-generator';
import { hashPassword, verifyPassword } from '@/utils/password';
import type { SignupDto, LoginDto } from './validations';

export const createUser = async (input: SignupDto) => {
  await connectDB();
  const exists = await User.findOne({ email: input.email });
  if (exists) throw new Error('Email already in use');
  const doc = await new User({
    id: generateServerSideId('user'),
    name: input.name,
    email: input.email,
    passwordHash: hashPassword(input.password),
    isDeleted: false,
  }).save();
  const { passwordHash, ...safe } = doc.toObject();
  return safe;
};

export const verifyUser = async (input: LoginDto) => {
  await connectDB();
  const user = await User.findOne({ email: input.email });
  if (!user) return null;
  const ok = verifyPassword(input.password, user.passwordHash);
  if (!ok) return null;
  const { passwordHash, ...safe } = user.toObject();
  return safe;
};
