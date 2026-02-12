import { Request, Response } from 'express';
import axios from 'axios';

interface PubDevPackage {
    name: string;
    latest: {
        version: string;
        pubspec: {
            description: string;
            homepage: string;
        };
    };
}

export const getCliDetails = async (req: Request, res: Response) => {
    try {
        const url = 'https://pub.dev/api/packages/easy_init_cli';
        const { data } = await axios.get<PubDevPackage>(url);

        const details = {
            name: data.name,
            latestVersion: data.latest.version,
            description: data.latest.pubspec.description,
            homepage: data.latest.pubspec.homepage,
            fetchedAt: new Date().toISOString(),
        };

        res.json(details);
    } catch (error) {
        console.error('Error fetching CLI details:', error);
        res.status(500).json({ error: 'Failed to fetch CLI details' });
    }
};
