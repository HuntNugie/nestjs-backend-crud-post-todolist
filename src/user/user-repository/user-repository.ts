import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma/prisma.service';
import { UpdateUserDto } from '../dto/update-user.dto/update-user.dto';

@Injectable()
export class UserRepository {
  constructor(private prisma: PrismaService) {}

  //   untuk mencari user berdasarkan email
  async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  //   untuk mendapatkan seluruh user
  async findUserALL() {
    return this.prisma.user.findMany();
  }

  //   untuk menambahkan data user
  async createUser(data) {
    return this.prisma.user.create({ data });
  }

  //   untuk update data user
  async updateUserByEmail(email: string, data: UpdateUserDto) {
    return this.prisma.user.update({ where: { email }, data });
  }

  //   untuk menghapus data user
  async deleteUserByEmail(email: string) {
    return this.prisma.user.delete({ where: { email } });
  }
}
