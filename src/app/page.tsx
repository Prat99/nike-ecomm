import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
             <Image src="/nike-logo-header.svg" alt="Nike Logo" width={100} height={100}/>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-black transition-colors">
                Shoes
              </a>
              <a href="#" className="text-gray-700 hover:text-black transition-colors">
                Apparel
              </a>
              <a href="#" className="text-gray-700 hover:text-black transition-colors">
                Accessories
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-black">
                Search
              </button>
              <button className="text-gray-700 hover:text-black">
                Cart
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Just Do It
          </h2>
          <p className="text-xl md:text-2xl mb-8">
            Discover the latest Nike products and gear
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600">
            Discover our latest collection of Nike products
          </p>
        </div>
        
        <ProductGrid />
      </main>

      <Footer />
    </div>
  );
}
