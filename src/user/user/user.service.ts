import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from '../user-repository/user-repository';
import { UserDto } from '../dto/user.dto/user.dto';
import { UpdateUserDto } from '../dto/update-user.dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private repo: UserRepository) {}
  // async addUser(email:string){
  //     return this.repo.findUserALl()
  // }

  // untuk mendapatkan seluruh data user
  async getUserAll() {
    return this.repo.findUserALL();
  }

  // untuk mendapatkan satu data user by email
  async getUserByEmail(email: string) {
    const data = await this.repo.findUserByEmail(email);
    if (!data) {
      throw new NotFoundException('user tidak di temukan');
    }
    return data;
  }

  //   untuk menambahkan satu data
  async addUser(data: UserDto) {
    const exist = await this.repo.findUserByEmail(data.email);
    if (exist) {
      throw new ConflictException(
        `user dengan email ${exist.email} sudah di gunakan user lain`,
      );
    }
    return this.repo.createUser(data);
  }

  //   untuk mengupdate user data
  async updateUser(email: string, data: UpdateUserDto) {
    const exist = await this.repo.findUserByEmail(email);
    if (!exist) {
      throw new NotFoundException(`user dengan email ${email} tidak ada`);
    }
    return this.repo.updateUserByEmail(email, data);
  }

  //   untuk menghapus user data
  async deleteUser(email: string) {
    const exist = await this.repo.findUserByEmail(email);
    if (!exist) {
      throw new NotFoundException(
        `user dengan email ${email} tidak dapat di temukan`,
      );
    }
    return this.repo.deleteUserByEmail(email);
  }
}
