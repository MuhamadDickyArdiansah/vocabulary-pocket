import express, {type Express, type Request, type Response, type NextFunction}  from "express";
import {router} from "./routes/routes.js";
const app:Express = express();

import cors from 'cors';

const allowedOrigin = [
  "http://localhost:5173",
  "https://vocabulary-pocket-five.vercel.app",
]

app.use(cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    credentials: true,
}));

app.get('/', (req:Request,res:Response)=> {
    res.send('hello')
})

app.use(express.json());
app.use((req, _res, next) => {
  req.cookies = Object.fromEntries((req.headers.cookie ?? '').split(';').filter(Boolean).map((part) => {
    const separator = part.indexOf('=');
    return [part.slice(0, separator).trim(), decodeURIComponent(part.slice(separator + 1).trim())];
  }));
  next();
});
app.use(router);

app.listen(3000, () => {
  console.log(`Server running on port 3000`);
});
