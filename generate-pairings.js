// Secret Santa Pairing Generator
// This script generates valid pairings with the constraints

const fs = require('fs');

// Read family data
const familyData = JSON.parse(fs.readFileSync('./family.json', 'utf8'));
const participants = familyData.participants;

// Rules:
// 1. Cal Hope (id: 9) MUST give to Paul Blackburn (id: 6)
// 2. No one can give to someone with the same lastName

function isValidPairing(giverId, receiverId, participants) {
  const giver = participants.find(p => p.id === giverId);
  const receiver = participants.find(p => p.id === receiverId);

  // Can't give to yourself
  if (giverId === receiverId) return false;

  // Can't give to same lastName
  if (giver.lastName === receiver.lastName) return false;

  return true;
}

function generatePairings() {
  const pairings = {};

  // Rule 1: Fix Cal Hope (9) -> Paul Blackburn (6)
  pairings[9] = 6;

  // Get remaining givers and receivers
  const remainingGivers = participants.filter(p => p.id !== 9).map(p => p.id);
  const remainingReceivers = participants.filter(p => p.id !== 6).map(p => p.id);

  // Try to find valid pairings (with randomization)
  const maxAttempts = 10000;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const tempPairings = { ...pairings };
    const availableReceivers = [...remainingReceivers];
    let success = true;

    // Shuffle givers for randomness
    const shuffledGivers = [...remainingGivers].sort(() => Math.random() - 0.5);

    for (const giverId of shuffledGivers) {
      // Find valid receivers for this giver
      const validReceivers = availableReceivers.filter(receiverId =>
        isValidPairing(giverId, receiverId, participants)
      );

      if (validReceivers.length === 0) {
        success = false;
        break;
      }

      // Pick a random valid receiver
      const receiverId = validReceivers[Math.floor(Math.random() * validReceivers.length)];
      tempPairings[giverId] = receiverId;

      // Remove receiver from available pool
      const index = availableReceivers.indexOf(receiverId);
      availableReceivers.splice(index, 1);
    }

    if (success) {
      return tempPairings;
    }
  }

  throw new Error('Could not generate valid pairings after ' + maxAttempts + ' attempts');
}

// Generate pairings
const pairings = generatePairings();

// Verify the pairings
console.log('Generated Pairings:');
console.log('==================');
for (const [giverId, receiverId] of Object.entries(pairings)) {
  const giver = participants.find(p => p.id === parseInt(giverId));
  const receiver = participants.find(p => p.id === receiverId);
  console.log(`${giver.firstName} ${giver.lastName} -> ${receiver.firstName} ${receiver.lastName}`);
}

// Verify rules
console.log('\nVerifying Rules:');
console.log('================');

// Check Cal -> Paul
if (pairings[9] === 6) {
  console.log('✓ Cal Hope gives to Paul Blackburn');
} else {
  console.log('✗ FAILED: Cal Hope does not give to Paul Blackburn');
}

// Check no same lastName
let sameLastNameViolations = 0;
for (const [giverId, receiverId] of Object.entries(pairings)) {
  const giver = participants.find(p => p.id === parseInt(giverId));
  const receiver = participants.find(p => p.id === receiverId);
  if (giver.lastName === receiver.lastName) {
    console.log(`✗ FAILED: ${giver.firstName} ${giver.lastName} gives to ${receiver.firstName} ${receiver.lastName} (same lastName)`);
    sameLastNameViolations++;
  }
}

if (sameLastNameViolations === 0) {
  console.log('✓ No same-lastName pairings');
}

// Save pairings to file
fs.writeFileSync('./pairings.json', JSON.stringify(pairings, null, 2));
console.log('\nPairings saved to pairings.json');
