import React from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { ProductCardShimmer } from '../components/shimmers/ShimmerLoaders';
import { motion } from 'framer-motion';
import LazyLoad from 'react-lazyload';

const Explore = () => {
  const { filteredProducts, loading } = useProducts();

  return (
    <div className="min-h-screen bg-brand-dark pb-32">
      {/* Search/Header handled by Navbar if floating, otherwise add here */}
      <div className="pt-32 pb-12 px-6 text-center">
        <h1 className="text-5xl font-black text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Discovery Feed ✨</h1>
        <p className="text-brand-pink font-bold uppercase tracking-[0.3em] text-[10px] drop-shadow-[0_0_5px_rgba(234,56,142,0.6)]">Curating your next glow up</p>
      </div>

      <div className="container px-4">
        {loading ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="break-inside-avoid mb-6">
                <ProductCardShimmer />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="break-inside-avoid mb-6"
              >
                <LazyLoad height={400} offset={100} once>
                  <ProductCard product={product} />
                </LazyLoad>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-[4rem] border border-white/10">
            <h2 className="text-2xl font-black text-gray-400">No vibes found matching your search.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
