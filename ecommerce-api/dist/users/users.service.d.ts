import { Model } from 'mongoose';
import { UserDocument, UserRole } from './users.schema';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: Model<UserDocument>);
    findByEmail(email: string): Promise<UserDocument | null>;
    findById(id: string): Promise<UserDocument | null>;
    createUser(email: string, passwordHash: string, role?: UserRole): Promise<UserDocument>;
    ensureExists(id: string): Promise<UserDocument>;
}
