import { usersFixture } from 'test/fixtures/user.fixture';
import { User } from '../model/user.model';
import { FindByUsernamePort } from '../port/find-by-username.port';

export class FindByUsername extends FindByUsernamePort {
  execute(username: string): Promise<User | undefined> {
    return Promise.resolve(
      usersFixture.find((user) => user.username === username),
    );
  }
}
