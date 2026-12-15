
import { count, error } from "node:console";
import { pool } from "../application/database.js";
import type { CreateUserRequest, UserResponse } from "../model/user-model.js";
import { UserValidation } from "../validation/user-validation.js";
import { Validation } from "../validation/validation.js";
import bcrypt from "bcrypt";

export class UserService {
    static async register(request:CreateUserRequest):Promise<UserResponse> {
        const registerRequest = Validation.validate(UserValidation.REGISTER, request);

        const totalUserWithSameName = await pool.query(`SELECT * from "user" WHERE name = $1`, [registerRequest.name]);

        const count = totalUserWithSameName.rowCount;
        if (count !== 0) {
            throw new Error('User with the same name already exists');
        }

        const hash_password = await bcrypt.hash(registerRequest.password, 10);
        const result = await pool.query(`INSERT INTO "user" (name, password) VALUES ($1, $2) RETURNING name`, [registerRequest.name, hash_password]);

        return result.rows[0];
    }

    static async get():Promise<any> {
        const { rows } = await pool.query(`SELECT * FROM "user"`);
        return rows;
    }
}