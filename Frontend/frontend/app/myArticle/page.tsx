'use client';

import { RootState } from '@/redux/store';
import { logout } from '@/redux/userSlice';
import { deleteArticle, getArticle, updateArticle } from '@/services/articleService';
import { UserLogout } from '@/services/userService';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface Article {
  articleId: string;
  title: string;
  description: string;
  type: string;
  image: string;
  date: string;
  likes: string[];
  dislikes: string[];
  blocks: string[];
}

interface Toast {
  show: boolean;
  message: string;
  type: 'success' | 'error';
}

export default function MyArticles() {
  const [articles, setArticles] = useState<Article[] | null>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast>({ show: false, message: '', type: 'success' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [refresh,setRefresh] = useState(false);

  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    type: string;
    image: File | string | null;
  }>({
    title: '',
    description: '',
    type: '',
    image: null,
  });

  const categories: string[] = [
    'Technology', 'Health', 'Lifestyle', 'Business', 'Education', 'Entertainment', 'Sports'
  ];

  const user = useSelector((state:RootState)=>state.user.user);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(()=>{
    getArticle(user?.userId ?? '').then((response)=>{
      setArticles(response.data.data)
    })
  },[refresh]);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleEdit = (article: Article) => {
    setCurrentArticle(article);
    setFormData({
      title: article.title,
      description: article.description,
      type: article.type,
      image: article.image
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!formData.title || !formData.description || !formData.type) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    if (currentArticle) {
      setArticles(articles?.map((article) =>
        article.articleId === currentArticle.articleId
          ? { ...article, title: formData.title, description: formData.description, type: formData.type, image: typeof formData.image === 'string' ? formData.image : article.image }
          : article
      ) ?? null);

      setIsEditModalOpen(false);

      try {
        const payload = new FormData();
        payload.append('title', formData.title);
        payload.append('description', formData.description);
        payload.append('type', formData.type);

        if (formData.image instanceof File) {
          payload.append('image', formData.image);
        } else if (typeof formData.image === 'string') {
          payload.append('image', formData.image);
        }
        updateArticle(currentArticle.articleId,payload).then(()=>{
          showToast('Article updated successfully!', 'success');
          setRefresh(!refresh);
        })
      } catch (error:any) {
        showToast(error.response.data.message, 'error');
      }
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      setArticles(articles?.filter((article) => article.articleId !== deleteId) ?? null);
      setIsDeleteModalOpen(false);
      deleteArticle(deleteId)
        .then(()=>setRefresh(!refresh))
        .catch(()=>showToast('Failed to delete article','error'));
      showToast('Article deleted successfully','success');
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-8">ArticleHub</h1>
          <nav className="space-y-2">
            <a href="/dashboard" className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">Dashboard</a>
            <a href="/createArticle" className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">Create Article</a>
            <a href="myArticle" className="block px-4 py-3 rounded-lg bg-blue-600 transition-colors">My Articles</a>
            <a href="/settings" className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">Settings</a>
            <button onClick={()=>{
              UserLogout().then(()=>{
                dispatch(logout());
                router.push('/auth/signin');
              })
            }} className="block px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors text-red-400">
              Logout
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg" onClick={()=>setIsSidebarOpen(true)}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h2 className="text-2xl font-bold text-gray-900">My Articles</h2>
            </div>
            <button onClick={()=>router.push('/createArticle')} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
              Create New Article
            </button>
          </div>
        </header>

        {/* Article Cards */}
        <main className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles?.map((article) => (
              <div key={article.articleId} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300">
                <img src={article.image} alt={article.title} className="w-full h-48 object-cover"/>
                <div className="p-6">
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">{article.type}</span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">{article.description}</p>

                  {/* ✅ Added Likes / Dislikes / Blocks Counts */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span>👍 {article.likes.length}</span>
                    <span>👎 {article.dislikes.length}</span>
                    <span>⛔ {article.blocks.length}</span>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={()=>handleEdit(article)} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Edit</button>
                    <button onClick={()=>handleDeleteClick(article.articleId)} className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors">Delete</button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && currentArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Edit Article</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <input type="text" placeholder="Title" value={formData.title} onChange={(e)=>setFormData({...formData,title:e.target.value})} className="w-full px-4 py-3 border rounded-lg"/>
              <textarea placeholder="Description" value={formData.description} onChange={(e)=>setFormData({...formData,description:e.target.value})} className="w-full px-4 py-3 border rounded-lg"/>
              <select value={formData.type} onChange={(e)=>setFormData({...formData,type:e.target.value})} className="w-full px-4 py-3 border rounded-lg">
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <input type="file" accept="image/*" onChange={handleImageUpload} />

              {formData.image && typeof formData.image !== 'string' && (
                <img src={URL.createObjectURL(formData.image)} alt="Preview" className="w-full h-48 object-cover rounded-lg mt-2"/>
              )}
              {formData.image && typeof formData.image === 'string' && (
                <img src={formData.image} alt="Preview" className="w-full h-48 object-cover rounded-lg mt-2"/>
              )}

              <div className="flex gap-4 pt-4">
                <button onClick={handleSaveEdit} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg">Save Changes</button>
                <button onClick={()=>setIsEditModalOpen(false)} className="flex-1 px-6 py-3 bg-gray-200 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Delete Article?</h3>
              <p className="text-gray-600 mb-6">Are you sure? This cannot be undone.</p>
              <div className="flex gap-4">
                <button onClick={confirmDelete} className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg">Confirm</button>
                <button onClick={()=>setIsDeleteModalOpen(false)} className="flex-1 px-6 py-3 bg-gray-200 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-lg text-white ${toast.type==='success'?'bg-green-500':'bg-red-500'}`}>
          {toast.message}
        </div>
      )}

    </div>
  );
}
