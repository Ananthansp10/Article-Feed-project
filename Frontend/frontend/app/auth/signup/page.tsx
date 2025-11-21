'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { register } from '@/services/userService';
import toast from 'react-hot-toast';
import { AxiosResponse } from 'axios';

const ARTICLE_CATEGORIES = [
  'Politics',
  'Sports',
  'Space',
  'Technology',
  'Lifestyle',
  'History',
];

const validateUsername = (username: string): string => {
  if (!username) return 'Username is required';
  if (username.length < 3) return 'Username must be at least 3 characters';
  if (username.length > 30) return 'Username must be less than 30 characters';
  if (!/^[a-zA-Z0-9_]+$/.test(username)) return 'Username can only contain letters, numbers, and underscores';
  return '';
};

const validateEmail = (email: string): string => {
  if (!email) return 'Email is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  return '';
};

const validatePhone = (phone: string): string => {
  if (!phone) return 'Phone number is required';
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) return 'Phone number must be between 10-15 digits';
  return '';
};

const validatePassword = (password: string): string => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
  if (!/[0-9]/.test(password)) return 'Password must contain at least one number';
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'Password must contain at least one special character';
  return '';
};

const IconUser = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const IconMail = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const IconPhone = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const IconLock = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const IconEye = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const IconEyeOff = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

const IconCheck = ({ className = '' }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
  </svg>
);

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    preferences: [] as string[],
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preferencesTouched, setPreferencesTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field as keyof typeof formData]);
  };

  const validateField = (field: string, value: string | string[]) => {
    let error = '';

    switch (field) {
      case 'username':
        error = validateUsername(value as string);
        break;
      case 'email':
        error = validateEmail(value as string);
        break;
      case 'phone':
        error = validatePhone(value as string);
        break;
      case 'password':
        error = validatePassword(value as string);
        break;
      case 'confirmPassword':
        if (value !== formData.password) {
          error = 'Passwords do not match';
        }
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
    return error;
  };

  const togglePreference = (category: string) => {
    setPreferencesTouched(true);
    setFormData((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(category)
        ? prev.preferences.filter((p) => p !== category)
        : [...prev.preferences, category],
    }));
  };

  const isFieldValid = (field: string) => {
    return touched[field] && !errors[field] && formData[field as keyof typeof formData];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setPreferencesTouched(true);

    const allFields = ['username', 'email', 'phone', 'password', 'confirmPassword'];
    const newTouched: Record<string, boolean> = {};
    const newErrors: Record<string, string> = {};

    allFields.forEach((field) => {
      newTouched[field] = true;
      const error = validateField(field, formData[field as keyof typeof formData]);
      if (error) newErrors[field] = error;
    });

    setTouched(newTouched);
    setErrors(newErrors)

    if (formData.preferences.length === 0) {
      newErrors.preferences = 'Please select at least one article preference';
    }

    if (Object.values(newErrors).some((error) => error)) {
      setIsSubmitting(false);
      return;
    }

    register({
        userName:formData.username,
        email:formData.email,
        phoneNumber:formData.phone,
        preference:formData.preferences,
        password:formData.password
    }).then((response)=>{
        setIsSubmitting(false)
        toast.success(response.data.message)
        router.push('/auth/signin')
    }).catch((error)=>{
      toast.error(error.response.data.message)
    })
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#2D5DFF] to-[#1A1A1A] p-16 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-[#FFB800] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#2D5DFF] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-8">
            <div className="w-16 h-16 bg-[#FFB800] rounded-2xl flex items-center justify-center mb-6 transform rotate-12">
              <svg className="w-10 h-10 text-[#1A1A1A] transform -rotate-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </div>
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Discover Articles That Matter to You
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Join thousands of readers exploring personalized content across politics, technology, lifestyle, and more. Your next great read awaits.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-[#FFB800] mb-2">10K+</div>
              <div className="text-white/80">Daily Articles</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-[#FFB800] mb-2">50K+</div>
              <div className="text-white/80">Active Readers</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#333333] mb-3">Create Account</h2>
              <p className="text-gray-500">Create your account to explore your personalized article world.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <label className="block text-sm font-medium text-[#333333] mb-2">Username</label>
                <div className="relative">
                  <IconUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    onBlur={() => handleBlur('username')}
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none ${
                      errors.username && touched.username
                        ? 'border-red-400 focus:border-red-500'
                        : touched.username && !errors.username && formData.username
                        ? 'border-green-400 focus:border-green-500'
                        : 'border-gray-200 focus:border-[#2D5DFF]'
                    }`}
                    placeholder="johndoe"
                  />
                  {isFieldValid('username') && (
                    <IconCheck className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                </div>
                {errors.username && touched.username && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.username}</p>
                )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-[#333333] mb-2">Email</label>
                <div className="relative">
                  <IconMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none ${
                      errors.email && touched.email
                        ? 'border-red-400 focus:border-red-500'
                        : touched.email && !errors.email && formData.email
                        ? 'border-green-400 focus:border-green-500'
                        : 'border-gray-200 focus:border-[#2D5DFF]'
                    }`}
                    placeholder="john@example.com"
                  />
                  {isFieldValid('email') && (
                    <IconCheck className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                </div>
                {errors.email && touched.email && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.email}</p>
                )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-[#333333] mb-2">Phone Number</label>
                <div className="relative">
                  <IconPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none ${
                      errors.phone && touched.phone
                        ? 'border-red-400 focus:border-red-500'
                        : touched.phone && !errors.phone && formData.phone
                        ? 'border-green-400 focus:border-green-500'
                        : 'border-gray-200 focus:border-[#2D5DFF]'
                    }`}
                    placeholder="+1 234 567 8900"
                  />
                  {isFieldValid('phone') && (
                    <IconCheck className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                </div>
                {errors.phone && touched.phone && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.phone}</p>
                )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-[#333333] mb-2">Password</label>
                <div className="relative">
                  <IconLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    onBlur={() => handleBlur('password')}
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none ${
                      errors.password && touched.password
                        ? 'border-red-400 focus:border-red-500'
                        : touched.password && !errors.password && formData.password
                        ? 'border-green-400 focus:border-green-500'
                        : 'border-gray-200 focus:border-[#2D5DFF]'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <IconEyeOff className="w-5 h-5" /> : <IconEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.password}</p>
                )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-[#333333] mb-2">Confirm Password</label>
                <div className="relative">
                  <IconLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    onBlur={() => handleBlur('confirmPassword')}
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none ${
                      errors.confirmPassword && touched.confirmPassword
                        ? 'border-red-400 focus:border-red-500'
                        : touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword
                        ? 'border-green-400 focus:border-green-500'
                        : 'border-gray-200 focus:border-[#2D5DFF]'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? <IconEyeOff className="w-5 h-5" /> : <IconEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.confirmPassword}</p>
                )}
              </div>

              <div className="pt-2">
                <label className="block text-sm font-medium text-[#333333] mb-3">Article Preferences</label>
                <div className="flex flex-wrap gap-2">
                  {ARTICLE_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => togglePreference(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                        formData.preferences.includes(category)
                          ? 'bg-gradient-to-r from-[#2D5DFF] to-[#4A7DFF] text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                {errors.preferences && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-fade-in">{errors.preferences}</p>
                )}
                {(!errors.preferences || !preferencesTouched) && (
                  <p className="text-xs text-gray-500 mt-3 ml-1">Select at least 1 for personalized feed</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#2D5DFF] to-[#FFB800] text-white font-semibold py-4 rounded-xl hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Already have an account?</span>
                </div>
              </div>
              <button onClick={()=>router.push('/auth/signin')} className="mt-4 text-[#2D5DFF] font-semibold hover:text-[#1A46CC] transition-colors">
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

