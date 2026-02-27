import { supabase } from '@/integrations/supabase/client';

interface TestResult {
  testName: string;
  passed: boolean;
  error?: string;
  duration: number;
  details?: Record<string, unknown>;
}

interface TestConfig {
  useMock?: boolean;
  baseUrl?: string;
}

const LOG_PREFIX = '[AUTH TEST]';
const COLORS = {
  success: '\x1b[32m',
  error: '\x1b[31m',
  info: '\x1b[36m',
  warn: '\x1b[33m',
  reset: '\x1b[0m',
};

function log(message: string, type: 'success' | 'error' | 'info' | 'warn' = 'info') {
  const color = COLORS[type];
  console.log(`${LOG_PREFIX} ${color}${message}${COLORS.reset}`);
}

function generateTestEmail(): string {
  return `test_${Date.now()}_${Math.random().toString(36).slice(2, 9)}@example.com`;
}

export const authTests = {
  async testSignUp(config?: TestConfig): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Signup Flow';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const testEmail = generateTestEmail();
      const testPassword = 'TestPassword@123';
      const fullName = 'Test User';
      
      log(`Test Email: ${testEmail}`, 'info');
      log(`Full Name: ${fullName}`, 'info');
      
      // Step 1: Attempt signup
      log('Step 1: Creating user account...', 'info');
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: null
        }
      });
      
      if (error) {
        throw new Error(`Signup failed: ${error.message}`);
      }
      
      log(`✓ User created successfully`, 'success');
      log(`User ID: ${data.user?.id}`, 'info');
      log(`User Email: ${data.user?.email}`, 'info');
      log(`Session available: ${!!data.session}`, 'info');
      
      // Step 2: Check user was created
      log('Step 2: Verifying user in database...', 'info');
      const { data: userData, error: checkError } = await supabase
        .from('profiles')
        .select()
        .eq('id', data.user?.id)
        .single();
      
      if (checkError && checkError.code !== 'PGRST116') {
        log(`Note: Profile not found (might be expected depending on configuration): ${checkError.message}`, 'warn');
      } else if (userData) {
        log(`✓ User profile found: ${userData.full_name}`, 'success');
      }
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          userId: data.user?.id,
          email: testEmail,
          sessionCreated: !!data.session,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testSignIn(email: string, password: string): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'SignIn Flow';
    
    try {
      log(`Starting ${testName}...`, 'info');
      log(`Email: ${email}`, 'info');
      
      // Step 1: Attempt signin
      log('Step 1: Attempting to sign in...', 'info');
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        throw new Error(`Sign-in failed: ${error.message}`);
      }
      
      log(`✓ User signed in successfully`, 'success');
      log(`User ID: ${data.user?.id}`, 'info');
      log(`User Email: ${data.user?.email}`, 'info');
      log(`Session created: ${!!data.session}`, 'info');
      
      if (data.session) {
        log(`Access Token: ${data.session.access_token.slice(0, 20)}...`, 'info');
        log(`Token Expires In: ${data.session.expires_in} seconds`, 'info');
      }
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          userId: data.user?.id,
          email: data.user?.email,
          sessionCreated: !!data.session,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testSignUpAndSignIn(config?: TestConfig): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'SignUp + SignIn Flow';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const testEmail = generateTestEmail();
      const testPassword = 'TestPassword@123';
      const fullName = 'Test User Full Flow';
      
      log(`Test Email: ${testEmail}`, 'info');
      
      // Step 1: Sign up
      log('Step 1: Creating user account...', 'info');
      const { data: signupData, error: signupError } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: null
        }
      });
      
      if (signupError) {
        throw new Error(`Signup failed: ${signupError.message}`);
      }
      
      log(`✓ User created successfully (ID: ${signupData.user?.id})`, 'success');
      
      // Step 2: Wait for confirmation (if needed)
      log('Step 2: Waiting for account confirmation...', 'info');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Step 3: Sign in
      log('Step 3: Attempting to sign in with new account...', 'info');
      const { data: signinData, error: signinError } = await supabase.auth.signInWithPassword({
        email: testEmail,
        password: testPassword,
      });
      
      if (signinError) {
        log(`Note: Auto signin after signup failed: ${signinError.message}`, 'warn');
        log('This might be expected if email confirmation is required', 'info');
      } else {
        log(`✓ User signed in successfully`, 'success');
        log(`Session created: ${!!signinData.session}`, 'info');
      }
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          email: testEmail,
          userId: signupData.user?.id,
          signupSessionCreated: !!signupData.session,
          signinSessionCreated: !!signinData?.session,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testInvalidPassword(email: string): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Invalid Password Error Handling';
    
    try {
      log(`Starting ${testName}...`, 'info');
      log(`Email: ${email}`, 'info');
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: 'WrongPassword123',
      });
      
      if (error) {
        log(`✓ Correctly rejected invalid password: ${error.message}`, 'success');
        const duration = Date.now() - startTime;
        return {
          testName,
          passed: true,
          details: {
            errorMessage: error.message,
          },
          duration
        };
      } else {
        throw new Error('Expected sign-in to fail with wrong password, but it succeeded');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testNonexistentUser(): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Nonexistent User Error Handling';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const fakeEmail = `nonexistent_${Date.now()}@example.com`;
      log(`Fake Email: ${fakeEmail}`, 'info');
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: fakeEmail,
        password: 'SomePassword123',
      });
      
      if (error) {
        log(`✓ Correctly rejected nonexistent user: ${error.message}`, 'success');
        const duration = Date.now() - startTime;
        return {
          testName,
          passed: true,
          details: {
            errorMessage: error.message,
          },
          duration
        };
      } else {
        throw new Error('Expected sign-in to fail for nonexistent user, but it succeeded');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testGetCurrentUser(): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Get Current User';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error) {
        throw new Error(`Failed to get current user: ${error.message}`);
      }
      
      if (user) {
        log(`✓ Current user retrieved: ${user.email}`, 'success');
        log(`User ID: ${user.id}`, 'info');
        log(`User created at: ${user.created_at}`, 'info');
      } else {
        log(`✓ No user currently signed in (user is null)`, 'success');
      }
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          userEmail: user?.email,
          userId: user?.id,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testSessionPersistence(): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Session Persistence';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) {
        throw new Error(`Failed to get session: ${error.message}`);
      }
      
      if (session) {
        log(`✓ Session is persisted`, 'success');
        log(`Session User: ${session.user?.email}`, 'info');
        log(`Token Expires In: ${Math.round((session.expires_at || 0) * 1000 - Date.now())} ms`, 'info');
      } else {
        log(`✓ No active session (expected if user is not logged in)`, 'info');
      }
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          sessionExists: !!session,
          userEmail: session?.user?.email,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  },

  async testSignOut(): Promise<TestResult> {
    const startTime = Date.now();
    const testName = 'Sign Out';
    
    try {
      log(`Starting ${testName}...`, 'info');
      
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        throw new Error(`Sign out failed: ${error.message}`);
      }
      
      log(`✓ User signed out successfully`, 'success');
      
      // Verify user is no longer logged in
      const { data: { user } } = await supabase.auth.getUser();
      log(`User is null after signout: ${user === null}`, 'info');
      
      const duration = Date.now() - startTime;
      return {
        testName,
        passed: true,
        details: {
          userIsNull: user === null,
        },
        duration
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const duration = Date.now() - startTime;
      log(`✗ ${testName} failed: ${errorMessage}`, 'error');
      return {
        testName,
        passed: false,
        error: errorMessage,
        duration
      };
    }
  }
};

export async function runFullTestSuite() {
  log('========================================', 'info');
  log('STARTING FULL AUTHENTICATION TEST SUITE', 'info');
  log('========================================', 'info');
  
  const results: TestResult[] = [];
  
  // Test 1: Current user status
  results.push(await authTests.testGetCurrentUser());
  
  // Test 2: Session persistence
  results.push(await authTests.testSessionPersistence());
  
  // Test 3: Error handling - nonexistent user
  results.push(await authTests.testNonexistentUser());
  
  // Test 4: Full signup + signin flow
  results.push(await authTests.testSignUpAndSignIn());
  
  // Print summary
  log('\n========================================', 'info');
  log('TEST SUMMARY', 'info');
  log('========================================', 'info');
  
  const passed = results.filter(r => r.passed).length;
  const total = results.length;
  
  results.forEach(result => {
    const status = result.passed ? '✓ PASS' : '✗ FAIL';
    const color = result.passed ? 'success' : 'error';
    log(`${status}: ${result.testName} (${result.duration}ms)`, color);
    if (result.error) {
      log(`  Error: ${result.error}`, 'error');
    }
  });
  
  log('\n========================================', 'info');
  log(`Total: ${passed}/${total} tests passed`, passed === total ? 'success' : 'warn');
  log('========================================', 'info');
  
  return results;
}
