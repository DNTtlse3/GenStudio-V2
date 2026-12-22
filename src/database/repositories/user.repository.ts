import db from "@/database/connection";

import type { User } from "@/types/user.type";

export class UserRepository {

    findAll() : User[] {
        return db
        .prepare("SELECT * FROM users")
        .all() as User[];
    }

    findById(id : number) : User | undefined {
        return db
        .prepare("SELECT * FROM WHERE id = ?")
        .get(id) as User | undefined;
    }

    findByEmail(email : string) : User | undefined {
        return db
        .prepare("SELECT * FROM WHERE email = ?")
        .get(email) as User | undefined;
    }

    create(user : User) : number {
        const result = db.prepare(`
            INSERT INTO users (email, password_hash, name, first_name)
            VALUES(?, ?, ?, ?)
        `).run(user.email, user.password_hash, user.name, user.first_name);

        return Number(result.lastInsertRowid);
    }

    updateName(id : number, name : string) : void {
        db
        .prepare(`
            UPDATE users
            SET name = ?
            WHERE id = ?
        `).run(name, id);
    }

    updateFirstName(id : number, first_name : string) : void {
        db
        .prepare(`
            UPDATE users
            SET first_name = ?
            WHERE id = ?
        `).run(first_name, id);
    }

    updateEmail(id : number, email : string) : void {
        db
        .prepare(`
            UPDATE users
            SET email = ?
            WHERE id = ?
        `).run(email, id);
    }

    updatePasswordHash(id : number, password_hash : string) : void {
        db
        .prepare(`
            UPDATE users
            SET password_hash = ?
            WHERE id = ?
        `).run(password_hash, id);
    }

    deleteUser(id : number) : void {
        db.prepare(
            "DELETE FROM users WHERE id = ?"
        ).run(id);
    }
}
