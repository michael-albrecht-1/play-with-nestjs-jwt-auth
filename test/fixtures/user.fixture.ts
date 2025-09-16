import { User } from 'src/user/domain/model/user.model';
import { Role } from 'src/user/domain/model/role.enum';

export const userFixture = new User(1, 'bob', '123', [Role.User]);

export const adminFixture = new User(2, 'mike', '456', [Role.User, Role.Admin]);

export const usersFixture = [userFixture, adminFixture];
