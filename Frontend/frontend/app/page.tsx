'use client'

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import FeaturedArticle from '@/components/FeaturedArticle';
import Footer from '@/components/Footer';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const user = useSelector((state:RootState)=>state.user.user)
  const router = useRouter()
  useEffect(()=>{
    if(user){
      router.push('/dashboard')
    }
  },[])
  return (
    <main className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero />
      <Categories />
      <FeaturedArticle />
      <Footer />
    </main>
  );
}