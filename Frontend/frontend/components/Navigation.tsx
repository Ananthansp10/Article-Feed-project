import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const router = useRouter()
  return (
    <nav className="bg-white px-[5%] py-6 flex justify-between items-center shadow-sm sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-indigo-600">
        <i className="fas fa-book-open text-3xl"></i>
        <span>ArticleFeed</span>
      </Link>
      <div className="flex gap-4">
        <button onClick={()=>router.push('/auth/signin')} className="px-6 py-2.5 rounded-full border-2 border-indigo-600 text-indigo-600 font-medium hover:bg-indigo-600 hover:text-white transition-all duration-300">
          Login
        </button>
        <button onClick={()=>router.push('/auth/signup')} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium shadow-lg shadow-indigo-600/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/40 transition-all duration-300">
          Sign Up
        </button>
      </div>
    </nav>
  );
}