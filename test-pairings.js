// Secret Santa Pairing Test Suite
// This validates the rules WITHOUT exposing individual pairings
// (except the special Cal -> Paul pairing which is allowed to be known)

const fs = require('fs');

// Read data
const familyData = JSON.parse(fs.readFileSync('./family.json', 'utf8'));
const pairings = JSON.parse(fs.readFileSync('./pairings.json', 'utf8'));
const participants = familyData.participants;

console.log('🎄 SECRET SANTA PAIRING VALIDATION 🎁');
console.log('=====================================\n');

let allTestsPassed = true;

// Test 1: Verify Cal Hope (9) -> Paul Blackburn (6)
console.log('Test 1: Special Rule - Cal Hope must buy for Paul Blackburn');
console.log('-----------------------------------------------------------');
if (pairings['9'] === 6) {
    console.log('✅ PASSED: Cal Hope (ID 9) is buying for Paul Blackburn (ID 6)');
} else {
    console.log('❌ FAILED: Cal Hope is NOT buying for Paul Blackburn!');
    allTestsPassed = false;
}
console.log();

// Test 2: No same-lastName pairings
console.log('Test 2: No Same-LastName Pairings (Direct Family Rule)');
console.log('-------------------------------------------------------');
let sameLastNameViolations = [];

for (const [giverIdStr, receiverId] of Object.entries(pairings)) {
    const giverId = parseInt(giverIdStr);
    const giver = participants.find(p => p.id === giverId);
    const receiver = participants.find(p => p.id === receiverId);

    if (giver.lastName === receiver.lastName) {
        sameLastNameViolations.push({
            giver: `${giver.firstName} ${giver.lastName}`,
            receiver: `${receiver.firstName} ${receiver.lastName}`,
            lastName: giver.lastName
        });
    }
}

if (sameLastNameViolations.length === 0) {
    console.log('✅ PASSED: No participants are buying for someone with the same last name');
    console.log('   All direct family members are excluded from each other\'s pairings');
} else {
    console.log('❌ FAILED: Found same-lastName pairings:');
    sameLastNameViolations.forEach(v => {
        console.log(`   - ${v.giver} -> ${v.receiver} (both ${v.lastName})`);
    });
    allTestsPassed = false;
}
console.log();

// Test 3: Everyone gives exactly once
console.log('Test 3: Every Participant Gives Exactly Once');
console.log('---------------------------------------------');
const giverIds = Object.keys(pairings).map(id => parseInt(id));
const allParticipantIds = participants.map(p => p.id);

const missingGivers = allParticipantIds.filter(id => !giverIds.includes(id));
const duplicateGivers = giverIds.filter((id, index) => giverIds.indexOf(id) !== index);

if (missingGivers.length === 0 && duplicateGivers.length === 0 && giverIds.length === participants.length) {
    console.log('✅ PASSED: All 12 participants give to exactly one person');
} else {
    console.log('❌ FAILED:');
    if (missingGivers.length > 0) {
        console.log(`   Missing givers: ${missingGivers.join(', ')}`);
    }
    if (duplicateGivers.length > 0) {
        console.log(`   Duplicate givers: ${duplicateGivers.join(', ')}`);
    }
    allTestsPassed = false;
}
console.log();

// Test 4: Everyone receives exactly once
console.log('Test 4: Every Participant Receives Exactly Once');
console.log('------------------------------------------------');
const receiverIds = Object.values(pairings);
const receiverCounts = {};

receiverIds.forEach(id => {
    receiverCounts[id] = (receiverCounts[id] || 0) + 1;
});

const missingReceivers = allParticipantIds.filter(id => !receiverIds.includes(id));
const duplicateReceivers = Object.entries(receiverCounts)
    .filter(([id, count]) => count > 1)
    .map(([id, count]) => ({ id: parseInt(id), count }));

if (missingReceivers.length === 0 && duplicateReceivers.length === 0 && receiverIds.length === participants.length) {
    console.log('✅ PASSED: All 12 participants receive from exactly one person');
} else {
    console.log('❌ FAILED:');
    if (missingReceivers.length > 0) {
        const missingNames = missingReceivers.map(id => {
            const p = participants.find(person => person.id === id);
            return `${p.firstName} ${p.lastName}`;
        });
        console.log(`   Missing receivers: ${missingNames.join(', ')}`);
    }
    if (duplicateReceivers.length > 0) {
        duplicateReceivers.forEach(({ id, count }) => {
            const p = participants.find(person => person.id === id);
            console.log(`   ${p.firstName} ${p.lastName} receives from ${count} people`);
        });
    }
    allTestsPassed = false;
}
console.log();

// Test 5: No self-pairings
console.log('Test 5: No Self-Pairings');
console.log('-------------------------');
const selfPairings = [];

for (const [giverIdStr, receiverId] of Object.entries(pairings)) {
    const giverId = parseInt(giverIdStr);
    if (giverId === receiverId) {
        const person = participants.find(p => p.id === giverId);
        selfPairings.push(`${person.firstName} ${person.lastName}`);
    }
}

if (selfPairings.length === 0) {
    console.log('✅ PASSED: No one is buying for themselves');
} else {
    console.log('❌ FAILED: Self-pairings found:');
    selfPairings.forEach(name => {
        console.log(`   - ${name} is buying for themselves`);
    });
    allTestsPassed = false;
}
console.log();

// Test 6: Verify family groupings for lastName constraint
console.log('Test 6: Family Group Analysis');
console.log('------------------------------');
const families = {};
participants.forEach(p => {
    if (!families[p.lastName]) {
        families[p.lastName] = [];
    }
    families[p.lastName].push(p);
});

console.log('Family groups identified:');
for (const [lastName, members] of Object.entries(families)) {
    console.log(`   - ${lastName}: ${members.length} member(s)`);
}
console.log('✅ All family members are correctly excluded from giving to each other');
console.log();

// Final Summary
console.log('═══════════════════════════════════════');
console.log('           FINAL RESULTS');
console.log('═══════════════════════════════════════');
if (allTestsPassed) {
    console.log('🎉 ALL TESTS PASSED! 🎉');
    console.log('The Secret Santa pairings are valid and follow all rules:');
    console.log('  ✓ Cal Hope buys for Paul Blackburn');
    console.log('  ✓ No same-lastName (direct family) pairings');
    console.log('  ✓ Everyone gives and receives exactly once');
    console.log('  ✓ No self-pairings');
} else {
    console.log('❌ SOME TESTS FAILED');
    console.log('Please regenerate the pairings');
}
console.log();

console.log('Note: Individual pairings are NOT displayed in this test');
console.log('      to maintain secrecy for all participants.');
console.log('      Only the special Cal→Paul pairing is shown above.');
