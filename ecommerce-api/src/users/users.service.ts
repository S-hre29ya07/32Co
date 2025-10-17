import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from './users.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async createUser(email: string, passwordHash: string, role: UserRole = UserRole.Customer): Promise<UserDocument> {
    const created = new this.userModel({ email, passwordHash, role });
    return created.save();
  }

  async ensureExists(id: string): Promise<UserDocument> {
    const u = await this.findById(id);
    if (!u) throw new NotFoundException('User not found');
    return u;
  }
}
