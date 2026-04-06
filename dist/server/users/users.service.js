var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from "@nestjs/common";
let UsersService = class UsersService {
    users = [
        { id: 1, name: "Alice", email: "alice@example.com", age: 24 },
        { id: 2, name: "Bob", email: "bob@example.com", age: 28 },
    ];
    nextId = 3;
    getUsers() {
        return this.users;
    }
    getUserById(id) {
        const user = this.users.find((item) => item.id === id);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return user;
    }
    createUser(createUserDto) {
        const user = {
            id: this.nextId++,
            ...createUserDto,
        };
        this.users.push(user);
        return user;
    }
    updateUser(id, updateUserDto) {
        const user = this.getUserById(id);
        Object.assign(user, updateUserDto);
        return user;
    }
    deleteUser(id) {
        const index = this.users.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        this.users.splice(index, 1);
    }
};
UsersService = __decorate([
    Injectable()
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map