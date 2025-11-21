'use client'

import { RootState } from '@/redux/store';
import { logout } from '@/redux/userSlice';
import { changePassword, getProfile, updateProfile } from '@/services/userService';
import { error } from 'console';
import { useRouter } from 'next/navigation';
import { useState, KeyboardEvent, ChangeEvent, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface User {
  userName: string;
  email: string;
  phoneNumber: string;
  preference: string[];
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface Toast {
  message: string;
  type?: 'success' | 'error';
}

export default function UserProfileSettings() {
  const [user, setUser] = useState<User | null>(null);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [showPasswordModal, setShowPasswordModal] = useState<boolean>(false);
  const [passwordForm, setPasswordForm] = useState<PasswordForm>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [toast, setToast] = useState<Toast | null>(null);
  const userDetails = useSelector((state: RootState) => state.user.user);
  const router = useRouter()
  const dispatch = useDispatch()

  useEffect(() => {
    if (userDetails?.userId) {
      getProfile(userDetails.userId)
        .then((response) => {
          setUser(response.data.data);
        })
        .catch(err => console.error(err));
    }
  }, [userDetails]);

  // Sync editedUser when user changes
  useEffect(() => {
    if (user) setEditedUser({ ...user });
  }, [user]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEdit = () => setIsEditing(true);
  const handleCancel = () => {
    setIsEditing(false);
    if (user) setEditedUser({ ...user });
  };
  const handleSave = () => {
    if (editedUser) {
      setUser({ ...editedUser });
      setIsEditing(false);
      updateProfile(userDetails?.userId ?? '',{userName:editedUser.userName,phoneNumber:editedUser.phoneNumber,preference:editedUser.preference}).then(()=>{
         showToast('Profile updated successfully!')
         router.push('/settings')
      })
      
    }
  };

  const handlePasswordReset = () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      showToast('All fields are required', 'error');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('New passwords do not match', 'error');
      setShowPasswordModal(false);
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      showToast('Password must be at least 8 characters', 'error');
      setShowPasswordModal(false);
      return;
    }
    setShowPasswordModal(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    changePassword(userDetails?.userId ?? '', passwordForm.newPassword).then(()=>{
      showToast('Profile updated successfully!');
      dispatch(logout())
      router.push('/auth/signin')
    }).catch((error)=>{
      showToast(error.response.data.message,'error')
    })
  };

  const handlePreferenceRemove = (pref: string) => {
    if (editedUser) {
      setEditedUser({
        ...editedUser,
        preference: editedUser.preference.filter(p => p !== pref)
      });
    }
  };

  const handlePreferenceAdd = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const target = e.target as HTMLInputElement;
      const value = target.value.trim();
      if (value && editedUser) {
        setEditedUser({
          ...editedUser,
          preference: [...editedUser.preference, value]
        });
        target.value = '';
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg transform transition-all duration-300 ${
            toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
          } text-white`}
        >
          {toast.message}
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-white shadow-lg">
          <div className="p-6">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-yellow-500 bg-clip-text text-transparent">
              Article Hub
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Profile Settings</h2>

            {user && editedUser && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-yellow-500 h-32"></div>

                <div className="px-8 py-6">
                  <div className="flex justify-between items-start -mt-16 mb-6">
                    <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center text-4xl">
                      👤
                    </div>
                    {!isEditing && (
                      <button
                        onClick={handleEdit}
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      >
                        Edit Profile
                      </button>
                    )}
                  </div>

                  {/* Name */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedUser.userName}
                        onChange={(e) => setEditedUser({ ...editedUser, userName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">{user.userName}</div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">Email</label>
                    <div className="px-4 py-3 bg-gray-100 rounded-xl text-gray-500 flex items-center justify-between">
                      <span>{user.email}</span>
                      <span className="text-xs bg-gray-300 px-2 py-1 rounded-full">Read-only</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">Phone Number</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editedUser.phoneNumber}
                        onChange={(e) => setEditedUser({ ...editedUser, phoneNumber: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">{user.phoneNumber}</div>
                    )}
                  </div>

                  {/* Preferences */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">Preferences</label>
                    <div className="px-4 py-3 bg-gray-50 rounded-xl">
                      <div className="flex flex-wrap gap-2">
                        {editedUser.preference.map((pref, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-yellow-100 text-blue-800 rounded-full text-sm font-medium"
                          >
                            {pref}
                            {isEditing && (
                              <button
                                onClick={() => handlePreferenceRemove(pref)}
                                className="ml-2 text-red-500 hover:text-red-700"
                              >
                                ×
                              </button>
                            )}
                          </span>
                        ))}
                      </div>
                      {isEditing && (
                        <input
                          type="text"
                          placeholder="Press Enter to add preference"
                          onKeyDown={handlePreferenceAdd}
                          className="w-full mt-3 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
                        />
                      )}
                    </div>
                  </div>

                  {/* Buttons */}
                  {isEditing ? (
                    <div className="flex gap-4 mt-8">
                      <button
                        onClick={handleSave}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-300 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <button
                        onClick={() => setShowPasswordModal(true)}
                        className="w-full px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-300 font-medium"
                      >
                        Reset Password
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all animate-scaleIn">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800">Reset Password</h3>
            </div>
            <div className="p-6 space-y-4">
              {['currentPassword', 'newPassword', 'confirmPassword'].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    {field === 'currentPassword'
                      ? 'Current Password'
                      : field === 'newPassword'
                      ? 'New Password'
                      : 'Confirm New Password'}
                  </label>
                  <input
                    type="password"
                    value={passwordForm[field as keyof PasswordForm]}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, [field]: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                  />
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-gray-200 flex gap-4">
              <button
                onClick={handlePasswordReset}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium"
              >
                Update Password
              </button>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-300 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
      `}</style>
    </div>
  );
}
