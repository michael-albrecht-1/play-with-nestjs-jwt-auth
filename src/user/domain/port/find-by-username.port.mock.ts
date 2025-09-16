import { FindByUsernamePort } from './find-by-username.port';

export class FindByUsernamePortMock extends FindByUsernamePort {
  execute = jest.fn();
}
