import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { authTests, runFullTestSuite } from '@/tests/authTestUtils';
import { supabase } from '@/integrations/supabase/client';

const TestAuthPage = () => {
  const [loading, setLoading] = useState(false);
  const [testEmail, setTestEmail] = useState('');
  const [testPassword, setTestPassword] = useState('');
  const [output, setOutput] = useState<string[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const addOutput = (message: string) => {
    setOutput(prev => [...prev, message]);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  const runTest = async (testFn: () => Promise<unknown>) => {
    setLoading(true);
    clearOutput();
    
    const originalLog = console.log;
    console.log = (message: string) => {
      addOutput(message);
      originalLog(message);
    };

    try {
      await testFn();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      addOutput(`Error: ${errorMessage}`);
    } finally {
      console.log = originalLog;
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dsa-purple/10 to-dsa-purple-light/10 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-dsa-purple mb-2">Authentication Test Suite</h1>
          <p className="text-muted-foreground">Test signup and signin operations with detailed logging</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Test Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Tests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => runTest(() => authTests.testGetCurrentUser())}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Get Current User
                </Button>
                <Button
                  onClick={() => runTest(() => authTests.testSessionPersistence())}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Check Session
                </Button>
                <Button
                  onClick={() => runTest(() => authTests.testSignUp())}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Test Signup
                </Button>
                <Button
                  onClick={() => runTest(() => authTests.testNonexistentUser())}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Test Invalid User
                </Button>
              </CardContent>
            </Card>

            {/* Signin Test */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test Signin</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="user@example.com"
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    value={testPassword}
                    onChange={(e) => setTestPassword(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => runTest(() => authTests.testSignIn(testEmail, testPassword))}
                  disabled={loading || !testEmail || !testPassword}
                  className="w-full"
                  variant="default"
                >
                  Signin
                </Button>
                <Button
                  onClick={() => runTest(() => authTests.testInvalidPassword(testEmail))}
                  disabled={loading || !testEmail}
                  className="w-full"
                  variant="outline"
                >
                  Test Wrong Password
                </Button>
              </CardContent>
            </Card>

            {/* Full Flow Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Full Flows</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => runTest(() => authTests.testSignUpAndSignIn())}
                  disabled={loading}
                  className="w-full"
                  variant="default"
                >
                  Signup + Signin
                </Button>
                <Button
                  onClick={() => runTest(() => authTests.testSignOut())}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Test Signout
                </Button>
                <Button
                  onClick={() => runTest(() => runFullTestSuite())}
                  disabled={loading}
                  className="w-full bg-dsa-purple hover:bg-dsa-purple/90"
                >
                  Run Full Suite
                </Button>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={clearOutput}
                  disabled={loading}
                  className="w-full"
                  variant="outline"
                >
                  Clear Output
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Console */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Test Output</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  ref={outputRef}
                  className="bg-black text-green-400 font-mono text-sm p-4 rounded h-96 overflow-y-auto border border-gray-700"
                >
                  {output.length === 0 ? (
                    <div className="text-gray-500">Output will appear here...</div>
                  ) : (
                    output.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap break-words">
                        {line}
                      </div>
                    ))
                  )}
                  {loading && <div className="text-yellow-400 mt-4">Running...</div>}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Documentation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Test Documentation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold mb-2">Available Tests:</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Get Current User</strong> - Retrieves the currently logged-in user</li>
                <li><strong>Check Session</strong> - Verifies if a valid session exists</li>
                <li><strong>Test Signup</strong> - Creates a new user account with random email</li>
                <li><strong>Test Invalid User</strong> - Attempts signin with nonexistent email (should fail)</li>
                <li><strong>Test Signin</strong> - Signs in with provided email and password</li>
                <li><strong>Test Wrong Password</strong> - Attempts signin with wrong password (should fail)</li>
                <li><strong>Signup + Signin</strong> - Complete flow: create account and sign in</li>
                <li><strong>Test Signout</strong> - Signs out the current user</li>
                <li><strong>Run Full Suite</strong> - Runs all tests in sequence</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">How to Use:</h3>
              <ol className="space-y-2 list-decimal list-inside">
                <li>Click any test button to run an individual test</li>
                <li>Watch the output console for detailed logging</li>
                <li>Check your browser console (F12) for additional debugging information</li>
                <li>Use "Run Full Suite" to test all scenarios automatically</li>
                <li>For signin tests, enter your test account credentials</li>
              </ol>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Browser Console:</h3>
              <p className="text-muted-foreground">
                Open Developer Tools (F12) and go to the Console tab to see detailed logs with timestamps and color-coded messages.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestAuthPage;
