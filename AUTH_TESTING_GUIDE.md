# Authentication Testing Guide

## Overview
This guide explains how to test signup and signin operations in the DSA Hub application using the built-in test suite.

## Quick Start

### 1. Run the Application
```bash
npm run dev
```

### 2. Access the Test Page
Open your browser and navigate to:
```
http://localhost:5173/test-auth
```

## Test Suite Features

The test suite provides automated testing for authentication flows with detailed console logging.

### Available Tests

#### Quick Tests
- **Get Current User**: Retrieves the currently logged-in user information
- **Check Session**: Verifies if a valid session exists and its expiration
- **Test Signup**: Creates a new user account with an auto-generated email
- **Test Invalid User**: Attempts to sign in with a nonexistent email (expects failure)

#### Signin Tests
- **Test Signin**: Signs in with provided email and password
  - Enter your test email and password
  - Logs detailed authentication information
- **Test Wrong Password**: Attempts signin with wrong password (expects failure)

#### Full Flow Tests
- **Signup + Signin**: Complete flow - creates account and immediately signs in
- **Test Signout**: Signs out the current user and verifies session is cleared
- **Run Full Suite**: Executes all tests in sequence with a comprehensive report

## Test Output

### Console Output Panel
The test page displays:
- Real-time test execution status
- Detailed logs with timestamps
- Success/error indicators
- Step-by-step execution details

### Browser Console (F12)
For more detailed debugging:
1. Open Developer Tools: `F12`
2. Go to **Console** tab
3. Run tests to see color-coded logs:
   - 🟢 Green: Success messages
   - 🔴 Red: Error messages
   - 🔵 Blue: Information messages
   - 🟡 Yellow: Warning messages

## Testing Workflow

### Test 1: Verify Current State
1. Click **Get Current User**
2. Check if you're logged in or logged out
3. Click **Check Session** to verify session validity

### Test 2: Test Signup Flow
1. Click **Test Signup**
2. Watch the output:
   - User creation confirmation
   - User ID and email
   - Session creation status
   - Profile verification in database
3. Note the generated test email for later testing

### Test 3: Test Signin Flow
1. Create a test account using **Test Signup** (or use an existing account)
2. Click **Sign out** to ensure you're logged out
3. Enter the email from step 1 in the **Test Signin** section
4. Enter the password: `TestPassword@123`
5. Click **Signin**
6. Verify success in the output panel

### Test 4: Test Error Handling
1. Click **Test Invalid User** to verify error handling for nonexistent accounts
2. Click **Test Wrong Password** and enter any valid email to test wrong password handling

### Test 5: Run Full Suite
1. Click **Run Full Suite**
2. Watch as the test suite:
   - Checks current user status
   - Verifies session persistence
   - Tests error handling
   - Runs complete signup + signin flow
   - Generates a comprehensive report

## Interpreting Results

### Success Indicators
```
✓ PASS: [Test Name] (duration in ms)
```

### Failure Indicators
```
✗ FAIL: [Test Name] (duration in ms)
Error: [Error message]
```

### Test Summary
```
Total: X/Y tests passed
```
- **X/Y = all pass**: All tests successful ✓
- **X/Y < all**: Some tests failed - review error messages

## Common Scenarios

### Scenario 1: New User Signup & Signin
1. Click **Test Signup**
2. Wait for confirmation
3. Enter the generated email in Test Signin section
4. Enter password: `TestPassword@123`
5. Click **Signin**
6. Verify success

### Scenario 2: Persistent Session Testing
1. Sign in successfully
2. Refresh the page (F5)
3. Click **Get Current User**
4. If logged in, session persisted ✓

### Scenario 3: Error Handling Testing
1. Click **Test Invalid User** (expects failure)
2. Click **Test Wrong Password** with any email (expects failure)
3. Verify proper error messages in output

## Troubleshooting

### No output appears
- Check browser console (F12) for JavaScript errors
- Ensure Supabase connection is configured
- Check network tab in DevTools for failed requests

### Tests timeout
- Check internet connection
- Verify Supabase service is accessible
- Check if rate limiting is active

### Signin fails but signup succeeded
- Wait 2-3 seconds before testing signin
- Verify email confirmation is enabled in Supabase
- Check if user email is correctly normalized

### Session doesn't persist after refresh
- Check browser's local storage settings
- Verify cookies are not blocked
- Check Supabase session configuration

## Advanced Usage

### Testing with Real Accounts
1. Go to the **Test Signin** section
2. Enter your actual account credentials
3. Click **Signin** to test with real account

### Batch Testing
1. Clear output with **Clear Output** button
2. Click **Run Full Suite** for comprehensive testing
3. Review the summary for all test results

### Performance Monitoring
- Test execution time is logged for each test
- Use this to monitor authentication performance
- Typically, tests should complete in 100-500ms

## File Structure

- `src/tests/authTestUtils.ts` - Core test utilities and functions
- `src/pages/TestAuthPage.tsx` - UI component for running tests
- `src/App.tsx` - Route registration for `/test-auth`

## API Reference

### Test Utilities
All tests are available in `authTestUtils.ts`:

```typescript
authTests.testGetCurrentUser()      // Get current logged-in user
authTests.testSessionPersistence()  // Check session validity
authTests.testSignUp()              // Create new account
authTests.testSignIn(email, pass)   // Sign in with credentials
authTests.testInvalidPassword(email) // Test wrong password handling
authTests.testNonexistentUser()     // Test nonexistent user handling
authTests.testSignUpAndSignIn()     // Complete signup + signin flow
authTests.testSignOut()             // Sign out and verify
runFullTestSuite()                  // Run all tests sequentially
```

## Best Practices

1. **Clear Output Between Tests**: Click "Clear Output" before running new tests
2. **Test in Order**: Follow the workflow suggested above
3. **Check Browser Console**: Always check F12 console for detailed logs
4. **Note Test Emails**: Save generated test emails for reuse
5. **Wait Between Tests**: Allow 1-2 seconds between rapid test runs

## Limitations

- Tests use a console-based approach (no UI test framework like Playwright)
- Email confirmation requirements depend on Supabase configuration
- Test data is not cleaned up automatically
- Tests are sequential, not parallel

## Support

For issues or questions:
1. Check browser console (F12) for error details
2. Review Supabase dashboard for authentication issues
3. Verify network connectivity and API availability
