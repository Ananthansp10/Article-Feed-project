'use client'

import { RootState } from '@/redux/store';
import { logout } from '@/redux/userSlice';
import { addReaction, blockArticle } from '@/services/articleService';
import { getArticleFeed, UserLogout } from '@/services/userService';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

type User = {
  userName: string;
  email:string
  preference: string[] | string;
};

type Article = {
  articleId: string;
  title: string;
  type: string;
  author: string;
  date: string;
  description: string;
  image: string;
  isLiked: boolean;
  isDisliked: boolean;
  isBlocked: boolean;
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [activeMenu, setActiveMenu] = useState<string>('Dashboard');
  const [refresh,setRefresh] = useState(false)
  const userDetails = useSelector((state: RootState) => state.user.user)
  const dispatch = useDispatch()
  const router = useRouter()

  const [articles, setArticles] = useState<Article[] | null>(null);

  useEffect(()=>{
    getArticleFeed(userDetails?.userId ?? '').then((response)=>{
      setArticles(response.data.data)
    })
  },[refresh])

  const categories: string[] = [
    'all',
    'Technology',
    'Science',
    'Business',
    'Sports',
    'Environment',
    'Politics',
  ];

  useEffect(()=>{
    if(userDetails){
      router.push('/dashboard')
    }else{
      router.push('/auth/signin')
    }
  },[])

  // Handlers
  const handleLike = (id: string) => {
    // setArticles((prev) =>
    //   prev ? prev.map((article) =>
    //     article.articleId === id
    //       ? { ...article, isDisliked: !article.isDisliked, isLiked: false }
    //       : article
    //   ) : null
    // );

    addReaction(id,userDetails?.userId ?? '', "Like").then((response)=>{
      toast.success(response.data.message)
      setRefresh(!refresh)
    })
  };

  const handleDislike = (id: string) => {
    // setArticles((prev) =>
    //   prev ? prev.map((article) =>
    //     article.articleId === id
    //       ? { ...article, isDisliked: !article.isDisliked, liked: false }
    //       : article
    //   ) : null
    // );

    addReaction(id,userDetails?.userId ?? '', "Dislike").then((response)=>{
      setRefresh(!refresh)
    })
  };

  const handleBlock = (id: string) => {
    // setArticles((prev) =>
    //   prev ? prev.map((article) =>
    //     article.articleId === id
    //       ? { ...article, isDisliked: !article.isDisliked, liked: false }
    //       : article
    //   ) : null
    // );

    blockArticle(id,userDetails?.userId ?? '').then((response)=>{
      toast.success(response.data.message)
      setRefresh(!refresh)
    })
  };

  const filteredArticles = articles ? articles
    .filter((article) => !article.isBlocked)
    .filter(
      (article) =>
        filterCategory === 'all' || article.type === filterCategory
    )
    .filter(
      (article) =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      const aPreferred = userDetails?.preference.includes(a.type);
      const bPreferred = userDetails?.preference.includes(b.type);
      if (aPreferred && !bPreferred) return -1;
      if (!aPreferred && bPreferred) return 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }) : null

    function navigate(itm:string){
      setActiveMenu(itm)
      if(itm == 'Logout'){
        UserLogout().then((response)=>{
          dispatch(logout())
          toast.success(response.data.message)
          router.push('/auth/signin')
        })
      }
      if(itm == 'Create Article'){
        router.push('/createArticle')
      }
      if(itm == 'My Articles'){
        router.push('/myArticle')
      }
      if(itm == 'Settings'){
        router.push('/settings')
      }
    }

  return (
    <div className="flex h-screen bg-[#F5F7FA]">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#1A1A1A] text-white transition-transform duration-300`}
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold text-[#2D5DFF]">ArticleHub</h1>
        </div>

        <nav className="mt-8">
          {['Dashboard', 'My Articles', 'Create Article', 'Settings', 'Logout'].map(
            (item) => (
              <button
                key={item}
                onClick={() => navigate(item)}
                className={`flex items-center w-full px-6 py-3 text-left transition-colors ${
                  activeMenu === item
                    ? 'bg-[#2D5DFF] text-white'
                    : 'text-gray-300 hover:bg-[#2D5DFF]'
                }`}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <div className="flex-1 max-w-2xl mx-4">
              <input
                type="text"
                placeholder="Search articles by title or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D5DFF]"
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#2D5DFF] rounded-full flex items-center justify-center text-white font-semibold">
                  {userDetails?.userName.split(' ')[0][0]}
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {userDetails?.userName}
                </span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="px-6 pb-4 flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filterCategory === cat
                    ? 'bg-[#2D5DFF] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </header>

        {/* Articles Feed */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-[#333333]">Your Feed</h2>
            <p className="text-gray-600 mt-1">
              Showing articles based on your preferences: {userDetails?.preference.toString().split( ',').join(' ,')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles?.map((article) => (
              <div
                key={article.articleId}
                className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
                      userDetails?.preference.includes(article.type)
                        ? 'bg-[#FFB800] text-[#1A1A1A]'
                        : 'bg-[#2D5DFF] text-white'
                    }`}
                  >
                    {article.type}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#333333] mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>
                        {new Date(article.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {article.description}
                  </p>

                  <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleLike(article.articleId)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        article.isLiked
                          ? 'bg-[#FFB800] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-[#FFB800] hover:text-white'
                      }`}
                    >
                      Like
                    </button>

                    <button
                      onClick={() => handleDislike(article.articleId)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        article.isDisliked
                          ? 'bg-[#FF4D4D] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-[#FF4D4D] hover:text-white'
                      }`}
                    >
                      Dislike
                    </button>

                    <button
                      onClick={() => handleBlock(article.articleId)}
                      className="ml-auto p-2 text-gray-400 hover:text-[#FF4D4D] hover:bg-gray-100 rounded-lg transition-colors"
                      title="Block article"
                    >
                      Block
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredArticles?.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        />
      )}
    </div>
  );
};

export default Dashboard;
