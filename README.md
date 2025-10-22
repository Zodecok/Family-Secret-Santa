# Family Secret Santa Website

A user-friendly Secret Santa website with enforced rules to ensure fair and family-appropriate gift exchanges.

## Features

- **User-Friendly Interface**: Simple dropdown selection with beautiful gradient styling
- **Confirmation Step**: Big confirmation modal to ensure users select their own name
- **Secret Pairings**: Each person can only see who they're buying for
- **Rule Enforcement**:
  - Cal Hope (ID 9) always buys for Paul Blackburn (ID 6)
  - No one buys for someone with the same last name (direct family)
  - Everyone gives and receives exactly once

## Files

- **index.html** - The main Secret Santa website (open this in a browser)
- **family.json** - List of all participants
- **pairings.json** - The hardcoded Secret Santa assignments (generated)
- **generate-pairings.js** - Script to generate new valid pairings
- **test-pairings.js** - Validation test suite

## How to Use the Website

1. Open `index.html` in any web browser
2. Select your name from the dropdown
3. Click "Reveal My Secret Santa"
4. Confirm that you selected YOUR name in the modal
5. See who you're buying for!

## Running Tests

To verify that all rules are followed without exposing the pairings:

```bash
node test-pairings.js
```

This will validate:
- ✅ Cal Hope buys for Paul Blackburn
- ✅ No same-lastName pairings (direct family excluded)
- ✅ Everyone gives exactly once
- ✅ Everyone receives exactly once
- ✅ No self-pairings

**Important**: The test output does NOT show individual pairings to maintain secrecy (except the special Cal→Paul rule).

## Regenerating Pairings (Optional)

If you need to generate new pairings (e.g., for next year):

```bash
node generate-pairings.js
```

This will:
1. Generate new random pairings following all rules
2. Display the pairings (for verification)
3. Save them to `pairings.json`
4. You'll need to update `index.html` with the new pairings manually

**Warning**: Regenerating will show all pairings in the console, so do this before the Secret Santa event!

## Rules Enforced

### Rule 1: Special Pairing
- Cal Hope (ID 9) must ALWAYS buy for Paul Blackburn (ID 6)
- This is hardcoded and cannot be changed

### Rule 2: No Same-LastName Pairings
Family groups (same lastName):
- **Horton**: Penny, Steven, Harry, Connor (4 members)
- **Blackburn**: Dani, Paul, Dillyn, Cooper (4 members)
- **Hope**: Cal (1 member)
- **Pounder**: Brad, Brooke, Nathaniel (3 members)

Members of the same family (same lastName) cannot be paired together.

## Privacy Note

The website is designed so that each person only sees their own assignment. The hardcoded pairings in the HTML file ensure that:
- No server is needed
- No data is transmitted
- Each person can only discover their own pairing
- The pairings remain secret until each person checks

## Technical Details

- Pure HTML/CSS/JavaScript (no dependencies)
- Works offline
- Mobile-responsive design
- Beautiful gradient styling with confirmation modal
- Pairings are embedded directly in the HTML for simplicity and privacy
