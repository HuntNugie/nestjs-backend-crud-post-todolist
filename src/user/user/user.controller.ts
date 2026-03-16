import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from '../dto/user.dto/user.dto';
import { UpdateUserDto } from '../dto/update-user.dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private user: UserService) {}
  @Get()
  async index() {
    const data = await this.user.getUserAll();
    return {
      status: true,
      statusCode: 200,
      data,
    };
  }

  @Get('/:email')
  async show(@Param('email') email: string) {
    const data = await this.user.getUserByEmail(email);
    return {
      status: true,
      statusCode: 200,
      data,
    };
  }

  @Post()
  async store(@Body() body: UserDto) {
    const data = await this.user.addUser(body);
    return {
      status: true,
      statusCode: 200,
      data,
    };
  }

  @Patch('/:email')
  async update(@Param('email') email: string, @Body() body: UpdateUserDto) {
    const data = await this.user.updateUser(email, body);
    return {
      status: true,
      statusCode: 200,
      data,
    };
  }

  @Delete('/:email')
  async destroy(@Param('email') email: string) {
    await this.user.deleteUser(email);
    return {
      status: true,
      statusCode: 200,
      message: 'berhasil menghapus data user',
    };
  }
}
