import { Injectable, NotFoundException } from "@nestjs/common";

import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { User } from "./interfaces/user.interface.js";

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: "Alice", email: "alice@example.com", age: 24 },
    { id: 2, name: "Bob", email: "bob@example.com", age: 28 },
  ];

  private nextId = 3;

  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User {
    const user = this.users.find((item) => item.id === id);

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  createUser(createUserDto: CreateUserDto): User {
    const user: User = {
      id: this.nextId++,
      ...createUserDto,
    };

    this.users.push(user);
    return user;
  }

  updateUser(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.getUserById(id);

    Object.assign(user, updateUserDto);
    return user;
  }

  deleteUser(id: number): void {
    const index = this.users.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    this.users.splice(index, 1);
  }
}
