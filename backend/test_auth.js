async function testAuth() {
    const BASE_URL = 'http://localhost:5000';
    console.log('--- Testing Authentication API ---');
    
    const testUser = {
        username: 'testuser_' + Date.now(),
        email: 'test' + Date.now() + '@example.com',
        password: 'Password123!'
    };

    try {
        // 1. Test Registration
        console.log('Testing Registration...');
        const regRes = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        const regData = await regRes.json();
        if (!regRes.ok) throw new Error(regData.error || 'Reg failed');
        console.log('Registration Success:', regData.user.username);
        const token = regData.token;

        // 2. Test Login
        console.log('Testing Login...');
        const loginRes = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testUser.email,
                password: testUser.password
            })
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(loginData.error || 'Login failed');
        console.log('Login Success! Token received.');

        // 3. Test Invalid Login
        console.log('Testing Invalid Login...');
        const invRes = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testUser.email,
                password: 'wrongpassword'
            })
        });
        const invData = await invRes.json();
        if (invRes.status === 400) {
            console.log('Invalid Login caught correctly (400):', invData.error);
        } else {
            throw new Error('Invalid login did not return 400');
        }

        console.log('\n--- Auth API Verification PASSED ---');
    } catch (err) {
        console.error('Verification FAILED:', err.message);
        process.exit(1);
    }
}

testAuth();
