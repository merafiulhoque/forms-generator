// components/RegisterForm.tsx
'use client';

import { useState, useCallback, memo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  User, 
  Mail, 
  IdCard, 
  Building, 
  Building2, 
  Lock, 
  Eye, 
  EyeOff,
  IndianRupee,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  employeeId: string;
  boName: string;
  soName: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  employeeId?: string;
  boName?: string;
  soName?: string;
  password?: string;
  confirmPassword?: string;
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

// Memoized InputField component to prevent unnecessary re-renders
const InputField = memo(({ 
  field, 
  label, 
  type = 'text', 
  icon: Icon, 
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  isValid,
  isPassword = false,
  showPassword = false,
  onTogglePassword
}: { 
  field: string; 
  label: string; 
  type?: string; 
  icon: any; 
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  touched: boolean;
  isValid: boolean;
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
}) => {
  const hasError = touched && error;
  const showValid = touched && !error && value;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type={isPassword ? (showPassword ? 'text' : 'password') : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={`
            w-full pl-10 pr-10 py-2.5 bg-gray-800/50 border rounded-lg 
            focus:outline-none focus:ring-2 transition-all text-white text-sm
            ${hasError 
              ? 'border-red-500 focus:ring-red-500/20' 
              : showValid 
                ? 'border-green-500 focus:ring-green-500/20' 
                : 'border-gray-700 focus:border-indigo-500 focus:ring-indigo-500/20'
            }
          `}
          placeholder={placeholder}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {isPassword && onTogglePassword && (
            <button
              type="button"
              onClick={onTogglePassword}
              className="text-gray-500 hover:text-gray-300"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
          {!isPassword && hasError && <XCircle className="w-4 h-4 text-red-500" />}
          {!isPassword && showValid && <CheckCircle className="w-4 h-4 text-green-500" />}
        </div>
      </div>
      {hasError && (
        <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
});

InputField.displayName = 'InputField';

const RegisterForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    employeeId: '',
    boName: '',
    soName: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Simple hash function
  const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // Validation functions
  const validateName = (name: string): string | undefined => {
    if (!name) return 'Name is required';
    if (!/^[A-Za-z\s]+$/.test(name)) return 'Only alphabetic characters allowed';
    if (name.length < 3) return 'Name must be at least 3 characters';
    return undefined;
  };

  const validateEmail = (email: string): string | undefined => {
    if (!email) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return undefined;
  };

  const validateEmployeeId = (id: string): string | undefined => {
    if (!id) return 'Employee ID is required';
    if (!/^\d+$/.test(id)) return 'Only numbers allowed';
    if (id.length < 4) return 'Employee ID must be at least 4 digits';
    return undefined;
  };

  const validateBOName = (name: string): string | undefined => {
    if (!name) return 'BO Name is required';
    if (name.length < 2) return 'BO Name must be at least 2 characters';
    return undefined;
  };

  const validateSOName = (name: string): string | undefined => {
    if (!name) return 'SO Name is required';
    if (name.length < 2) return 'SO Name must be at least 2 characters';
    return undefined;
  };

  const validatePassword = (password: string): string | undefined => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain at least one number';
    return undefined;
  };

  const validateConfirmPassword = (confirmPwd: string): string | undefined => {
    if (!confirmPwd) return 'Please confirm your password';
    if (confirmPwd !== formData.password) return 'Passwords do not match';
    return undefined;
  };

  // Handle input changes - using useCallback to prevent recreation
  const handleChange = useCallback((field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear general error when user types
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: undefined }));
    }
  }, [errors.general]);

  const validateField = useCallback((field: keyof FormData, value: string) => {
    let error: string | undefined;
    
    switch (field) {
      case 'name':
        error = validateName(value);
        break;
      case 'email':
        error = validateEmail(value);
        break;
      case 'employeeId':
        error = validateEmployeeId(value);
        break;
      case 'boName':
        error = validateBOName(value);
        break;
      case 'soName':
        error = validateSOName(value);
        break;
      case 'password':
        error = validatePassword(value);
        // Also validate confirm password when password changes
        if (formData.confirmPassword) {
          const confirmError = validateConfirmPassword(formData.confirmPassword);
          setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
        }
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(value);
        break;
    }

    setErrors(prev => ({ ...prev, [field]: error }));
  }, [formData.confirmPassword, formData.password]);

  const handleBlur = useCallback((field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  }, [formData, validateField]);

  // Check if employee ID already exists
  const checkEmployeeIdExists = (employeeId: string): boolean => {
    const existingData = localStorage.getItem(`user_${employeeId}`);
    return existingData !== null;
  };

  // Save user data to localStorage
  const saveToLocalStorage = async (data: FormData): Promise<void> => {
    const passwordHash = await hashPassword(data.password);
    
    const userData: StoredUserData = {
      name: data.name,
      email: data.email,
      employeeId: data.employeeId,
      boName: data.boName,
      soName: data.soName,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(`user_${data.employeeId}`, JSON.stringify(userData));
    
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    if (!registeredUsers.includes(data.employeeId)) {
      registeredUsers.push(data.employeeId);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }

    localStorage.setItem('currentUser', JSON.stringify({
      employeeId: data.employeeId,
      name: data.name,
      email: data.email,
      boName: data.boName,
      soName: data.soName,
      loginTime: new Date().toISOString()
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    // Validate all fields
    const newErrors: FormErrors = {};
    
    const nameError = validateName(formData.name);
    if (nameError) newErrors.name = nameError;
    
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;
    
    const employeeIdError = validateEmployeeId(formData.employeeId);
    if (employeeIdError) newErrors.employeeId = employeeIdError;
    
    const boNameError = validateBOName(formData.boName);
    if (boNameError) newErrors.boName = boNameError;
    
    const soNameError = validateSOName(formData.soName);
    if (soNameError) newErrors.soName = soNameError;
    
    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;
    
    const confirmPasswordError = validateConfirmPassword(formData.confirmPassword);
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

    // Check if employee ID already exists
    if (!employeeIdError && checkEmployeeIdExists(formData.employeeId)) {
      newErrors.employeeId = 'This Employee ID is already registered';
    }

    setErrors(newErrors);

    // If no errors, save and redirect
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        await saveToLocalStorage(formData);
        setIsSuccess(true);
        
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } catch (error) {
        setErrors({ general: 'An error occurred. Please try again.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg shadow-orange-500/25">
              <IndianRupee className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              India Post Forms
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white">Create Account</h2>
          <p className="text-gray-400 text-sm mt-1">Join to generate professional forms</p>
        </div>

        {/* Success Message */}
        {isSuccess && (
          <div className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-green-400 font-medium">Registration Successful!</p>
              <p className="text-green-400/70 text-sm">Redirecting to dashboard...</p>
            </div>
          </div>
        )}

        {/* General Error */}
        {errors.general && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <p className="text-red-400 text-sm">{errors.general}</p>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-6 border border-gray-800 shadow-2xl">
          <div className="space-y-4">
            <InputField
              field="name"
              label="Full Name"
              icon={User}
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(value) => handleChange('name', value)}
              onBlur={() => handleBlur('name')}
              error={errors.name}
              touched={touched.name}
              isValid={!!(touched.name && !errors.name && formData.name)}
            />

            <InputField
              field="email"
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(value) => handleChange('email', value)}
              onBlur={() => handleBlur('email')}
              error={errors.email}
              touched={touched.email}
              isValid={!!(touched.email && !errors.email && formData.email)}
            />

            <InputField
              field="employeeId"
              label="Employee ID"
              icon={IdCard}
              placeholder="Enter employee ID (numbers only)"
              value={formData.employeeId}
              onChange={(value) => handleChange('employeeId', value)}
              onBlur={() => handleBlur('employeeId')}
              error={errors.employeeId}
              touched={touched.employeeId}
              isValid={!!(touched.employeeId && !errors.employeeId && formData.employeeId)}
            />

            <div className="grid grid-cols-2 gap-3">
              <InputField
                field="boName"
                label="BO Name"
                icon={Building}
                placeholder="Branch Office"
                value={formData.boName}
                onChange={(value) => handleChange('boName', value)}
                onBlur={() => handleBlur('boName')}
                error={errors.boName}
                touched={touched.boName}
                isValid={!!(touched.boName && !errors.boName && formData.boName)}
              />

              <InputField
                field="soName"
                label="SO Name"
                icon={Building2}
                placeholder="Sub Office"
                value={formData.soName}
                onChange={(value) => handleChange('soName', value)}
                onBlur={() => handleBlur('soName')}
                error={errors.soName}
                touched={touched.soName}
                isValid={!!(touched.soName && !errors.soName && formData.soName)}
              />
            </div>

            <InputField
              field="password"
              label="Password"
              icon={Lock}
              placeholder="••••••••"
              value={formData.password}
              onChange={(value) => handleChange('password', value)}
              onBlur={() => handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              isValid={!!(touched.password && !errors.password && formData.password)}
              isPassword
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <InputField
              field="confirmPassword"
              label="Confirm Password"
              icon={Lock}
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(value) => handleChange('confirmPassword', value)}
              onBlur={() => handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              isValid={!!(touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword)}
              isPassword
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          </div>

          {/* Password Requirements */}
          <div className="mt-4 p-3 bg-gray-800/30 rounded-lg border border-gray-700/50">
            <p className="text-xs text-gray-400 mb-2">Password must contain:</p>
            <ul className="text-xs space-y-1">
              <li className={`flex items-center gap-1 ${formData.password.length >= 6 ? 'text-green-400' : 'text-gray-500'}`}>
                {formData.password.length >= 6 ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                At least 6 characters
              </li>
              <li className={`flex items-center gap-1 ${/[A-Z]/.test(formData.password) ? 'text-green-400' : 'text-gray-500'}`}>
                {/[A-Z]/.test(formData.password) ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                One uppercase letter
              </li>
              <li className={`flex items-center gap-1 ${/[a-z]/.test(formData.password) ? 'text-green-400' : 'text-gray-500'}`}>
                {/[a-z]/.test(formData.password) ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                One lowercase letter
              </li>
              <li className={`flex items-center gap-1 ${/[0-9]/.test(formData.password) ? 'text-green-400' : 'text-gray-500'}`}>
                {/[0-9]/.test(formData.password) ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                One number
              </li>
            </ul>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>

          <p className="text-center text-gray-400 text-sm mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Sign in
            </Link>
          </p>
          <Link href={"/"} className="text-center text-orange-400 text-sm mt-2 block hover:text-gray-300 transition-colors">
            Back to Home
          </Link>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-4">
          By registering, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;