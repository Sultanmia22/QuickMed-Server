import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, getDB } from './config/db';
dotenv.config();
const app = express();
const PORT = 3001;

// Middleware 
app.use(cors());
app.use(express.json());


app.post('/users', async (req: Request, res: Response) => {
    try {
        const db = getDB();
        const collection = db.collection('users');

        const userData = req.body;
        const result = await collection.insertOne(userData);

        res.status(201).json({
            success: true,
            message: 'User created successfully!',
            insertedId: result.insertedId,
            data: userData
        });
    }

    catch (er) {
        console.error(er)
        res.status(500).json({
            success: false,
            message: 'Something went wrong!'
        });
    }
})

// Home Route
app.get('/', (req: Request, res: Response) => {
    res.send('Hello! TypeScript Express Server is Running...');
});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error(' Failed to start server because DB connection failed:', error);
});