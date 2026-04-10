// components/LoginForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff,
  IndianRupee,
  AlertCircle,
  CheckCircle,
  IdCard,
  Form
} from 'lucide-react';

interface LoginFormData {
  identifier: string; // Can be email or employee ID
  password: string;
}

interface FormErrors {
  identifier?: string;
  password?: string;
  general?: string;
}

interface StoredUserData {
  name: string;
  email: string;
  employeeId: string;
  boName: string;
  soName: string;
  passwordHash: string;
  createdAt: string;
}

const LoginForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    identifier: '',
    password: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Hash function (must match the one used in registration)
  const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // Get all registered users
  const getAllUsers = (): StoredUserData[] => {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return registeredUsers
      .map((empId: string) => {
        const userData = localStorage.getItem(`user_${empId}`);
        return userData ? JSON.parse(userData) : null;
      })
      .filter((user: StoredUserData | null) => user !== null);
  };

  // Find user by email or employee ID
  const findUser = (identifier: string): StoredUserData | null => {
    const users = getAllUsers();
    
    // Check if identifier is email or employee ID
    const isEmail = identifier.includes('@');
    
    if (isEmail) {
      return users.find(user => user.email.toLowerCase() === identifier.toLowerCase()) || null;
    } else {
      return users.find(user => user.employeeId === identifier) || null;
    }
  };

  // Validate form fields
  const validateIdentifier = (value: string): string | undefined => {
    if (!value) return 'Email or Employee ID is required';
    if (value.length < 3) return 'Please enter a valid email or employee ID';
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) return 'Password is required';
    return undefined;
  };

  // Handle input changes
  const handleChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear general error when user starts typing
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: undefined }));
    }

    // Real-time validation for touched fields
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const validateField = (field: keyof LoginFormData, value: string) => {
    let error: string | undefined;
    
    switch (field) {
      case 'identifier':
        error = validateIdentifier(value);
        break;
      case 'password':
        error = validatePassword(value);
        break;
    }

    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleBlur = (field: keyof LoginFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  // Save session data
  const saveSession = (userData: StoredUserData) => {
    const sessionData = {
      employeeId: userData.employeeId,
      name: userData.name,
      email: userData.email,
      boName: userData.boName,
      soName: userData.soName,
      loginTime: new Date().toISOString()
    };

    if (rememberMe) {
      localStorage.setItem('currentUser', JSON.stringify(sessionData));
      localStorage.setItem('rememberMe', 'true');
    } else {
      sessionStorage.setItem('currentUser', JSON.stringify(sessionData));
    }

    // Store last login info
    localStorage.setItem(`lastLogin_${userData.employeeId}`, new Date().toISOString());
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      identifier: true,
      password: true
    });

    // Validate all fields
    const identifierError = validateIdentifier(formData.identifier);
    const passwordError = validatePassword(formData.password);

    setErrors({
      identifier: identifierError,
      password: passwordError
    });

    // If validation errors, stop
    if (identifierError || passwordError) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // Simulate network delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Find user
      const user = findUser(formData.identifier);

      // Check if user exists
      if (!user) {
        setErrors({
          general: 'No account found with this email or employee ID'
        });
        setIsLoading(false);
        return;
      }

      // Hash the provided password and compare
      const hashedPassword = await hashPassword(formData.password);
      
      if (hashedPassword !== user.passwordHash) {
        setErrors({
          password: 'Incorrect password'
        });
        setIsLoading(false);
        return;
      }

      // Login successful
      saveSession(user);

      // Redirect to dashboard
      router.push('/dashboard');
      
    } catch (error) {
      setErrors({
        general: 'An error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Quick login for demo/testing (only in development)
  const handleDemoLogin = () => {
    const users = getAllUsers();
    if (users.length > 0) {
      const lastUser = users[users.length - 1];
      setFormData({
        identifier: lastUser.email,
        password: '' // Password needs to be entered manually for security
      });
    } else {
      setErrors({
        general: 'No registered users found. Please create an account first.'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg shadow-orange-500/25">
              <Form className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Forms
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-gray-400 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* General Error */}
        {errors.general && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 animate-in slide-in-from-top-2 duration-200">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-sm">{errors.general}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-6 border border-gray-800 shadow-2xl">
          <div className="space-y-4">
            {/* Identifier Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email or Employee ID
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={formData.identifier}
                  onChange={(e) => handleChange('identifier', e.target.value)}
                  onBlur={() => handleBlur('identifier')}
                  className={`
                    w-full pl-10 pr-10 py-2.5 bg-gray-800/50 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all text-white text-sm
                    ${errors.identifier && touched.identifier
                      ? 'border-red-500 focus:ring-red-500/20' 
                      : touched.identifier && !errors.identifier && formData.identifier
                        ? 'border-green-500 focus:ring-green-500/20' 
                        : 'border-gray-700 focus:border-indigo-500 focus:ring-indigo-500/20'
                    }
                  `}
                  placeholder="Enter email or employee ID"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {touched.identifier && !errors.identifier && formData.identifier && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>
              {errors.identifier && touched.identifier && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.identifier}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className={`
                    w-full pl-10 pr-10 py-2.5 bg-gray-800/50 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all text-white text-sm
                    ${errors.password && touched.password
                      ? 'border-red-500 focus:ring-red-500/20' 
                      : 'border-gray-700 focus:border-indigo-500 focus:ring-indigo-500/20'
                    }
                  `}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && touched.password && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.password}
                </p>
              )}
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-gray-900"
              />
              <span className="text-sm text-gray-300">Remember me</span>
            </label>
            
            <Link
              href="/forgot-password"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>

          {/* Demo Helper (Development Only) */}
          {process.env.NODE_ENV === 'development' && (
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full mt-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm rounded-lg transition-colors border border-gray-700"
            >
              Quick Fill (Demo)
            </button>
          )}

          {/* Register Link */}
          <p className="text-center text-gray-400 text-sm mt-4">
            Don't have an account?{' '}
            <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Create account
            </Link>
          </p>
          <Link href={"/"} className="text-center text-orange-400 text-sm mt-2 block hover:text-gray-300 transition-colors">
            Back to Home
          </Link>
        </form>

        {/* Help Text */}
        <div className="mt-4 p-3 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-xs text-gray-500 text-center">
            <span className="text-indigo-400">💡 Tip:</span> You can login with either your email address or employee ID
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-4">
          © 2026 India Post Forms. Secure login.
        </p>
      </div>
    </div>
  );
};

export default LoginForm;