import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white px-[5%] py-12 border-t border-gray-200 mt-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto mb-8">
        <div>
          <h3 className="text-indigo-600 text-2xl mb-4 font-bold">ArticleFeed</h3>
          <p className="text-gray-600 leading-relaxed">
            Your gateway to quality content. Discover, read, and share articles that matter to you. Join thousands of readers worldwide.
          </p>
          <div className="flex gap-4 mt-4">
            {['twitter', 'facebook', 'linkedin', 'instagram'].map((social) => (
              <Link
                key={social}
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-indigo-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                <i className={`fab fa-${social}`}></i>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
          <ul className="space-y-3">
            {['About Us', 'Careers', 'Press', 'Blog'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Support</h4>
          <ul className="space-y-3">
            {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Discover</h4>
          <ul className="space-y-3">
            {['Featured', 'Popular', 'Categories', 'Authors'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-gray-200 text-gray-400 text-sm">
        <p>&copy; 2025 ArticleFeed. All rights reserved. Crafted with passion for readers everywhere.</p>
      </div>
    </footer>
  );
}