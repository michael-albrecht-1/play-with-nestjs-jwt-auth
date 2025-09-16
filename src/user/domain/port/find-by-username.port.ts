import { User } from '../model/user.model';

export abstract class FindByUsernamePort {
  abstract execute(username: string): Promise<User | undefined>;
}
