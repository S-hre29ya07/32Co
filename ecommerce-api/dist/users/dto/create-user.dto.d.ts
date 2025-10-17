import { UserRole } from '../users.schema';
export declare class CreateUserDto {
    email: string;
    password: string;
    role?: UserRole;
}
