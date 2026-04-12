import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma, type User as PrismaUser } from "@prisma/client";

import { PrismaService } from "../prisma/prisma.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { User } from "./entities/user.entity.js";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getUsers(): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return users.map((user) => this.toUserEntity(user));
  }

  async getUserById(id: number): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return this.toUserEntity(user);
  }

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    try {
      const user = await this.prisma.user.create({
        data: createUserDto,
      });

      return this.toUserEntity(user);
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    await this.getUserById(id);

    try {
      const user = await this.prisma.user.update({
        where: { id },
        data: updateUserDto,
      });

      return this.toUserEntity(user);
    } catch (error) {
      this.handlePrismaError(error, id);
    }
  }

  async deleteUser(id: number): Promise<void> {
    await this.getUserById(id);

    try {
      await this.prisma.user.delete({
        where: { id },
      });
    } catch (error) {
      this.handlePrismaError(error, id);
    }
  }

  private handlePrismaError(error: unknown, id?: number): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (this.isEmailUniqueConstraintError(error)) {
        throw new ConflictException({
          message: "Email already exists",
          errorCode: "EMAIL_ALREADY_EXISTS",
        });
      }

      if (error.code === "P2025" && id !== undefined) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
    }

    throw error;
  }

  private isEmailUniqueConstraintError(
    error: Prisma.PrismaClientKnownRequestError,
  ): boolean {
    const normalizedMessage = error.message.toLowerCase();

    return (
      (error.code === "P2002" && this.hasTargetField(error.meta?.target, "email")) ||
      (normalizedMessage.includes("unique constraint failed") &&
        normalizedMessage.includes("email"))
    );
  }

  private hasTargetField(target: unknown, field: string): boolean {
    if (Array.isArray(target)) {
      return target.includes(field);
    }

    return target === field;
  }

  private toUserEntity(user: PrismaUser): User {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      ...(user.age !== null ? { age: user.age } : {}),
    };
  }
}
