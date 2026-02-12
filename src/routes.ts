import { Router } from 'express';
import { createUser } from './controllers/userController';
import { getCliDetails } from './controllers/cliController';

const router = Router();

/**
 * @swagger
 * /user:
 *   post:
 *     summary: Create a user and return greeting
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *                 description: The user's name
 *                 example: John Doe
 *     responses:
 *       200:
 *         description: Greeting message and server info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Hello, John Doe!
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 status:
 *                   type: string
 *                   example: success
 *                 serverInfo:
 *                   type: object
 *                   properties:
 *                     platform:
 *                       type: string
 *                     uptime:
 *                       type: number
 *       400:
 *         description: Bad request
 */
router.post('/user', createUser);

/**
 * @swagger
 * /cli-details:
 *   get:
 *     summary: Get details of easy_init_cli package from pub.dev
 *     tags: [CLI]
 *     responses:
 *       200:
 *         description: Package details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 latestVersion:
 *                   type: string
 *                 description:
 *                   type: string
 *                 homepage:
 *                   type: string
 *                 fetchedAt:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 */
router.get('/cli-details', getCliDetails);

export default router;
