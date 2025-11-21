'use client';

interface ArticleCardProps {
  category: string;
  title: string;
  description: string;
  readTime: string;
  author: string;
  icon: string;
  gradient: string;
  iconColor: string;
}

export default function ArticleCard({
  category,
  title,
  description,
  readTime,
  author,
  icon,
  gradient,
  iconColor,
}: ArticleCardProps) {
  return (
    <article
      className="bg-white rounded-3xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
      onClick={() => console.log('Article clicked:', title)}
    >
      <div className={`w-full h-56 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <i className={`fas ${icon} text-7xl ${iconColor}`}></i>
      </div>
      <div className="p-7">
        <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-semibold mb-4 uppercase tracking-wide">
          {category}
        </span>
        <h3 className="text-2xl mb-3 text-gray-900 font-semibold leading-snug">
          {title}
        </h3>
        <p className="text-gray-600 text-base mb-5 leading-relaxed">
          {description}
        </p>
        <div className="flex items-center gap-4 text-gray-400 text-sm">
          <span>
            <i className="far fa-clock mr-1.5"></i>
            {readTime}
          </span>
          <span>
            <i className="far fa-user mr-1.5"></i>
            {author}
          </span>
        </div>
      </div>
    </article>
  );
}