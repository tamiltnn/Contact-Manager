import assert from 'assert';

const API_URL = 'http://localhost:5001';
let token = '';
let contactId = '';

// Dynamic test user so it doesn't fail on "User already exists"
const testUser = {
  name: 'Automated Tester',
  email: `autotest_${Date.now()}@example.com`,
  password: 'password123'
};

const testContact = {
  name: 'Test Contact',
  email: 'contact@test.com',
  phone: '1112223333',
  notes: 'Created by automated test script',
  tags: ['test', 'automation']
};

async function runTests() {
  console.log('🚀 Starting Automated API Tests...\n');

  try {
    // ---------------------------------------------------------
    // 1. Test User Registration
    // ---------------------------------------------------------
    console.log('1️⃣  Testing POST /api/auth/register...');
    console.log('   Sending Payload:', testUser);
    
    const regRes = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const regData = await regRes.json();
    
    console.log('\n   Response Status:', regRes.status);
    console.log('   Response JSON:', JSON.stringify(regData, null, 2));

    assert.strictEqual(regRes.status, 201, 'Registration should return 201 Created');
    assert.ok(regData.token, 'Registration should return a JWT token');
    
    token = regData.token; // Save token for protected routes
    console.log('\n✅ Registration passed!\n');
    console.log('--------------------------------------------------\n');

    // ---------------------------------------------------------
    // 2. Test Create Contact
    // ---------------------------------------------------------
    console.log('2️⃣  Testing POST /api/contacts...');
    console.log('   Sending Payload:', testContact);
    
    const createRes = await fetch(`${API_URL}/api/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(testContact)
    });
    const createData = await createRes.json();
    
    console.log('\n   Response Status:', createRes.status);
    console.log('   Response JSON:', JSON.stringify(createData, null, 2));

    assert.strictEqual(createRes.status, 201, 'Create contact should return 201');
    assert.strictEqual(createData.contact.name, testContact.name, 'Contact name should match payload');
    
    contactId = createData.contact._id; // Save contact ID for delete test
    console.log('\n✅ Create Contact passed!\n');
    console.log('--------------------------------------------------\n');

    // ---------------------------------------------------------
    // 3. Test Get All Contacts
    // ---------------------------------------------------------
    console.log('3️⃣  Testing GET /api/contacts...');
    
    const getRes = await fetch(`${API_URL}/api/contacts`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getData = await getRes.json();
    
    console.log('\n   Response Status:', getRes.status);
    console.log('   Response JSON:', JSON.stringify(getData, null, 2));

    assert.strictEqual(getRes.status, 200, 'Get contacts should return 200 OK');
    assert.ok(getData.contacts && getData.contacts.length >= 1, 'Should return an array with at least 1 contact');
    
    console.log('\n✅ Get Contacts passed!\n');
    console.log('--------------------------------------------------\n');

    // ---------------------------------------------------------
    // 4. Test Delete Contact
    // ---------------------------------------------------------
    console.log(`4️⃣  Testing DELETE /api/contacts/${contactId}...`);
    
    const delRes = await fetch(`${API_URL}/api/contacts/${contactId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const delData = await delRes.json();
    
    console.log('\n   Response Status:', delRes.status);
    console.log('   Response JSON:', JSON.stringify(delData, null, 2));

    assert.strictEqual(delRes.status, 200, 'Delete should return 200 OK');
    assert.strictEqual(delData.success, true, 'Delete success flag should be true');
    
    console.log('\n✅ Delete Contact passed!\n');
    console.log('--------------------------------------------------\n');

    // ---------------------------------------------------------
    // Conclusion
    // ---------------------------------------------------------
    console.log('🎉 ALL TESTS PASSED SUCCESSFULLY!');

  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    console.error(error.message);
    process.exit(1);
  }
}

// Execute the test suite
runTests();