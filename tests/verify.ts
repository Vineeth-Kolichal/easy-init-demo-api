import axios from 'axios';

const BASE_URL = 'http://localhost:3000';

async function verify() {
    console.log('Starting verification...');

    try {
        // 1. Test POST /api/user
        console.log('\nTesting POST /api/user...');
        const userRes = await axios.post(`${BASE_URL}/api/user`, { userName: 'Tester' });
        console.log('Status:', userRes.status);
        console.log('Data:', userRes.data);
        const userData = userRes.data as any;
        if (userData.message === 'Hello, Tester!' && userData.serverInfo) {
            console.log('✅ POST /api/user Passed');
        } else {
            console.error('❌ POST /api/user Failed');
        }

        // 2. Test GET /api/cli-details
        console.log('\nTesting GET /api/cli-details...');
        const cliRes = await axios.get(`${BASE_URL}/api/cli-details`);
        console.log('Status:', cliRes.status);
        console.log('Data:', cliRes.data);
        const cliData = cliRes.data as any;
        if (cliData.name === 'easy_init_cli' && cliData.latestVersion) {
            console.log('✅ GET /api/cli-details Passed');
        } else {
            console.error('❌ GET /api/cli-details Failed');
        }

        // 3. Test Swagger UI
        console.log('\nTesting Swagger UI...');
        const swaggerRes = await axios.get(`${BASE_URL}/api-docs/`);
        console.log('Status:', swaggerRes.status);
        const swaggerData = swaggerRes.data as any;
        if (swaggerRes.status === 200 && (typeof swaggerData === 'string' && swaggerData.includes('Swagger UI'))) {
            console.log('✅ Swagger UI Accessible');
        } else {
            console.error('❌ Swagger UI Failed');
        }

    } catch (error: any) {
        console.error('❌ Verification Failed:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
        }
    }
}

verify();
