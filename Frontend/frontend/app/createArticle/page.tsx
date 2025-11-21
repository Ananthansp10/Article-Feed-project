'use client';

import { RootState } from '@/redux/store';
import { logout } from '@/redux/userSlice';
import { createArticle } from '@/services/articleService';
import { useRouter } from 'next/navigation';
import { useState, ChangeEvent, DragEvent } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

type ArticleData = {
  title: string;
  description: string;
  category: string;
};

type Errors = {
  title?: string;
  description?: string;
  category?: string;
  image?: string;
};

type SubmitMessage = {
  type: 'success' | 'error' | '';
  text: string;
};

export default function CreateArticle() {
  const [formData, setFormData] = useState<ArticleData>({
    title: '',
    description: '',
    category: ''
  });
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitMessage, setSubmitMessage] = useState<SubmitMessage>({ type: '', text: '' });

  const router = useRouter()

  const categories: string[] = ['Sports', 'Politics', 'Space', 'Technology', 'Entertainment', 'Business', 'Health', 'Science'];

  // Input change
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Image change
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['image/png', 'image/jpg', 'image/jpeg'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, image: 'Please upload a PNG, JPG, or JPEG image' }));
        return;
      }
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  // Drag & drop handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => e.preventDefault();
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const validTypes = ['image/png', 'image/jpg', 'image/jpeg'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, image: 'Please upload a PNG, JPG, or JPEG image' }));
        return;
      }
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  // Validation
  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.category) newErrors.category = 'Category is required';
    return newErrors;
  };

  const user = useSelector((state:RootState)=>state.user.user)

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      const data = new window.FormData()
      data.append("title",formData.title)
      data.append("description",formData.description)
      data.append("type",formData.category)
      if(image){
        data.append("image",image)
      }
      console.log(image)
      data.append("author",user?.userId ?? '')

      console.log(data)

      createArticle(user?.userId ?? '', data).then((response)=>{
        toast.success(response.data.message)
        router.push('/myArticle')
      }).catch((error)=>{
        toast.error(error.response.data.message)
      })

      setFormData({ title: '', description: '', category: '' });
      setImage(null);
      setImagePreview(null);
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'Failed to create article. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const dispatch = useDispatch()

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 hidden lg:block" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>
          <nav className="space-y-2">
            <a href="/dashboard" className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">Dashboard</a>
            <a href="#" className="block px-4 py-3 text-white rounded-lg transition" style={{ backgroundColor: '#2D5DFF' }}>Create Article</a>
            <a href="/myArticle" className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">My Articles</a>
            <a href="/settings" className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">Settings</a>
            <button onClick={()=>{
              dispatch(logout())
              router.push('/auth/signin')
            }} className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">Logout</button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2" style={{ color: '#1A1A1A' }}>Create New Article</h2>
            <p className="text-gray-600">Fill in the details below to publish a new article</p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            {/* Title */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1A1A1A' }}>
                Title <span style={{ color: '#FFB800' }}>*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                style={{ borderColor: errors.title ? '#EF4444' : '#E5E7EB' }}
                placeholder="Enter article title"
              />
              {errors.title && <p className="mt-2 text-sm text-red-500">{errors.title}</p>}
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1A1A1A' }}>
                Description <span style={{ color: '#FFB800' }}>*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition resize-none"
                style={{ borderColor: errors.description ? '#EF4444' : '#E5E7EB' }}
                placeholder="Write a detailed description of your article"
              />
              {errors.description && <p className="mt-2 text-sm text-red-500">{errors.description}</p>}
            </div>

            {/* Category */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1A1A1A' }}>
                Category <span style={{ color: '#FFB800' }}>*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                style={{ borderColor: errors.category ? '#EF4444' : '#E5E7EB', color: formData.category ? '#333333' : '#9CA3AF' }}
              >
                <option value="">Select a category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              {errors.category && <p className="mt-2 text-sm text-red-500">{errors.category}</p>}
            </div>

            {/* Image Upload */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1A1A1A' }}>
                Image (Optional)
              </label>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed rounded-lg p-8 text-center transition cursor-pointer hover:border-blue-400"
                style={{ borderColor: errors.image ? '#EF4444' : '#E5E7EB' }}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setImage(null);
                        setImagePreview(null);
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div>
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-gray-600 mb-1">Drag & drop an image here, or click to select</p>
                    <p className="text-sm text-gray-400">PNG, JPG, JPEG up to 10MB</p>
                  </div>
                )}
                <input id="file-input" type="file" name="image" accept="image/png,image/jpg,image/jpeg" onChange={handleImageChange} className="hidden" />
              </div>
              {errors.image && <p className="mt-2 text-sm text-red-500">{errors.image}</p>}
            </div>

            {/* Submit Message */}
            {submitMessage.text && (
              <div className={`mb-6 p-4 rounded-lg ${submitMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {submitMessage.text}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-4 rounded-lg font-semibold text-white transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: isSubmitting ? '#9CA3AF' : 'linear-gradient(135deg, #2D5DFF 0%, #FFB800 100%)', opacity: isSubmitting ? 0.6 : 1 }}
            >
              {isSubmitting ? 'Creating Article...' : 'Create Article'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
