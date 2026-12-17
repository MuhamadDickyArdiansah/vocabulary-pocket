import type { Response, Request } from "express";
import { pool } from "../application/database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { CreateUserRequest } from "../model/user-model.js";
import { UserService } from "../service/user-service.js";


export class UserController {

    // static async register(req: Request, res: Response): Promise<void> {
    static async register(req: Request, res: Response){
//         const { name, password } = req.body;
//         const hash_password = await bcrypt.hash(password, 10);
        try {
            const request = req.body as CreateUserRequest;
            const response = await UserService.register(request);
            res.status(201).json({ data: response });
//             const rows = await pool.query<User>(    
// `INSERT INTO "user" (name, password) VALUES ($1, $2) RETURNING *`, [name, hash_password]);
            
//             res.status(201).json(rows.rows[0]);

        }       
    catch (error) {

            console.error('Error executing query', error);
            res.status(500).json({ error: 'Internal server error' });
        }   
    }

    static async login(req: Request, res: Response): Promise<void> {
       const { name, password } = req.body;

    if (!name || !password) {
        res.status(400).json({ error: 'Name and password are required' });
        return;
    }

    try {
        const rows = await pool.query(
            `SELECT id, name, password FROM "user" WHERE name = $1`,
            [name]
        );

        const user = rows.rows[0];
        if (!user) {
            // Jika menggunakan bcrypt:
            // const isMatch = user ? await bcrypt.compare(password, user.password) : false;
            // if (!isMatch) { ... }
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not configured');
        }
        // JWT `sub` is a string claim; PostgreSQL commonly returns integer IDs.
        const token = jwt.sign({ sub: String(user.id), name: user.name }, secret, { expiresIn: '15m' });

        const decoded = jwt.decode(token);

console.log("Generated Token:", {
    issuedAt: typeof decoded === 'object' && decoded !== null ? decoded.iat : undefined,
    expiresAt: typeof decoded === 'object' && decoded !== null ? decoded.exp : undefined,
  currentTime: Math.floor(Date.now() / 1000),
});

        res.cookie('session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite:  process.env.NODE_ENV === "production" ? "none" : "lax",
            path: '/',
            maxAge: 24 * 60 * 60 * 1000,
        });
        res.status(200).json({
            user: {
                id: user.id,
                name: user.name,
            },
        });
        } catch (error) {
            console.error('Error executing query', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    static async get(req: Request, res: Response): Promise<void> {
        try {
            const response = await UserService.get();
            console.log(`Fetched ${response.length} users`);
            res.status(200).json(response);
        } catch (error) {
            console.error('Error executing query', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    

    static async update(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const { name, password } = req.body;    

      
    try {

        const currentResult = await pool.query(`SELECT * FROM "user" WHERE id = $1`, [id]);
        const currentUser = currentResult.rows[0];
        if (!currentUser) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        const data : {name?: string; password?: string} = {};

        if (name !== undefined && name.trim() !==''){
            data.name = name;
        } 
        if (password !== undefined && password.trim() !==''){
            data.password = await bcrypt.hash(password, 10);;
        }
        
            const rows = await pool.query(
                `UPDATE "user" SET name = $1, password = $2 WHERE id = $3 RETURNING *`,
                [data.name??currentUser.name, data.password??currentUser.password, id]
            );  
            res.status(200).json(rows.rows[0]);
        } catch (error) {
            console.error('Error executing query', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    static async delete(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            await pool.query(`DELETE FROM "user" WHERE id = $1`, [id]);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error executing query', error);
            res.status(500).json({ error: 'Internal server error' });
        }

    }

    static async logout(req: Request, res: Response): Promise<void> {
        res.clearCookie('session', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
        res.status(200).json({ data: 'Logged out successfully' });
    }

    static async session(req: Request, res: Response): Promise<void> {
        const token = req.cookies?.session;
        const secret = process.env.JWT_SECRET;
        if (!token || !secret) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        try {
            const payload = jwt.verify(token, secret);
            if (typeof payload === 'string' || typeof payload.sub !== 'string') {
                res.status(401).json({ error: 'Invalid session' });
                return;
            }
            res.status(200).json({ user: { id: payload.sub, name: payload.name } });
        } catch {
            res.status(401).json({ error: 'Invalid or expired session' });
        }
    }
}
