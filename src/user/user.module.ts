import { Module } from '@nestjs/common';
import { FindByUsernamePort } from './domain/port/find-by-username.port';
import { FindByUsername } from './domain/usecase/find-by-username.usecase';

@Module({
  controllers: [],
  providers: [
    {
      provide: FindByUsernamePort,
      useClass: FindByUsername,
    },
  ],
  exports: [FindByUsernamePort],
})
export class UserModule {}
