import ArticleCard from './ArticleCard';

const articles = [
  {
    id: 1,
    category: 'Space',
    title: 'The Future of Mars Colonization',
    description: 'Exploring the technological advances and challenges that will shape humanity\'s journey to the Red Planet in the next decade.',
    readTime: '8 min read',
    author: 'Dr. Sarah Chen',
    icon: 'fa-rocket',
    gradient: 'from-indigo-200 to-indigo-300',
    iconColor: 'text-indigo-600',
  },
  {
    id: 2,
    category: 'Technology',
    title: 'AI Revolution: Beyond ChatGPT',
    description: 'An in-depth look at emerging AI technologies that are transforming industries from healthcare to creative arts.',
    readTime: '12 min read',
    author: 'Marcus Johnson',
    icon: 'fa-microchip',
    gradient: 'from-amber-100 to-amber-200',
    iconColor: 'text-amber-500',
  },
  {
    id: 3,
    category: 'Finance',
    title: 'Sustainable Investing in 2025',
    description: 'How ESG principles are reshaping global markets and creating new opportunities for conscious investors worldwide.',
    readTime: '10 min read',
    author: 'Emily Rodriguez',
    icon: 'fa-chart-line',
    gradient: 'from-emerald-200 to-emerald-300',
    iconColor: 'text-emerald-600',
  },
  {
    id: 4,
    category: 'Sports',
    title: 'Olympics 2024: Stories of Triumph',
    description: 'Celebrating the incredible athletes who defied odds and broke records at the world\'s greatest sporting event.',
    readTime: '6 min read',
    author: 'James Wilson',
    icon: 'fa-football-ball',
    gradient: 'from-red-200 to-red-300',
    iconColor: 'text-red-600',
  },
  {
    id: 5,
    category: 'Lifestyle',
    title: 'Mindfulness in the Digital Age',
    description: 'Practical strategies for maintaining mental wellness and finding balance in our hyper-connected modern world.',
    readTime: '7 min read',
    author: 'Lisa Chang',
    icon: 'fa-heart',
    gradient: 'from-purple-200 to-purple-300',
    iconColor: 'text-purple-600',
  },
  {
    id: 6,
    category: 'Politics',
    title: 'Climate Policy: A Global Perspective',
    description: 'Examining international cooperation and the policy frameworks driving environmental action across nations.',
    readTime: '11 min read',
    author: 'David Martinez',
    icon: 'fa-landmark',
    gradient: 'from-blue-200 to-blue-300',
    iconColor: 'text-blue-600',
  },
];

export default function FeaturedArticles() {
  return (
    <section className="px-[5%] py-1 pb-20">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-4xl text-gray-900 font-bold">Featured Articles</h2>
        <span className="bg-gradient-to-r from-amber-500 to-amber-400 text-white px-4 py-1.5 rounded-2xl text-sm font-semibold flex items-center gap-2">
          <i className="fas fa-star"></i>
          Trending Now
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </section>
  );
}
