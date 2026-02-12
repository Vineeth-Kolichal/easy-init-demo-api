import { Request, Response } from 'express';

interface UserRequest {
    userName: string;
}

export const createUser = (req: Request, res: Response) => {
    const { userName } = req.body as UserRequest;

    if (!userName) {
        return res.status(400).json({ error: 'userName is required' });
    }

    const response = {
        message: `Hello, ${userName}!`,
        timestamp: new Date().toISOString(),
        status: 'success',
        serverInfo: {
            platform: process.platform,
            uptime: process.uptime(),
        },
    };

    res.json(response);
};
