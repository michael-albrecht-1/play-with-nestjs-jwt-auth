import { Controller, Get } from '@nestjs/common';
import { Role } from './user/domain/model/role.enum';
import { Roles } from './auth/role.decorator';

@Controller()
export class AppController {
  @Get()
  @Roles(Role.User)
  getHello(): string {
    return 'You are a user';
  }

  @Get('admin')
  @Roles(Role.Admin)
  getAdmin(): string {
    return 'You are an admin';
  }
}
