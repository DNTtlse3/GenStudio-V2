import { expect, test } from 'vitest';
import { UserService } from "../services/user.service";
import { User } from "../types/user.type";
import path from "node:path";

test('Create an user into the databse users', () => {

    const userService = new UserService();

    const userTest : User =

    {
        id            : 0,
        email         : "dev-app89@sms.fr",
        password_hash : "jksgfhgj4535===JVSFVJVJKFGH365413976",
        name          : "Rank",
        first_name    : "Tar",
        created_at    : ""
    }

    expect(userService.addUser(userTest)).toBeDefined();
});
