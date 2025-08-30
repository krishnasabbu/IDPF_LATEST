import React from 'react';
import { Package, Eye, Play, Calendar, ArrowRight, Zap } from 'lucide-react';
import { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  assignedProducts?: string[];
  isClientView?: boolean;
  isDeveloper?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  onSelectProduct,
  assignedProducts = [],
  isClientView = false,
  isDeveloper = false,
}) => {
  const isProductAssigned = (productId: string) => {
    return assignedProducts.includes(productId);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="professional-card max-w-md mx-auto p-8">
          <div className="h-20 w-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow animate-pulse-glow">
            <Package className="h-10 w-10 text-white" />
          </div>
          <h3 className="heading-4 mb-4">No Products Available</h3>
          <p className="body">
            {isDeveloper ? 'Create your first product to get started with the platform.' : 'No products have been assigned to you yet.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => {
        const assigned = isProductAssigned(product.id);
        const canAccess = isDeveloper || assigned;

        return (
          <div
            key={product.id}
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 group cursor-pointer transform hover:scale-105 transition-all duration-300 ${
              !canAccess ? 'opacity-75' : ''
            }`}
            onClick={() => onSelectProduct(product)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="h-14 w-14 bg-gradient-to-br from-red-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                  <Package className="h-8 w-8 text-white" />
                </div>
                {isClientView && !assigned && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                    <Eye className="h-3 w-3 mr-1" />
                    View Only
                  </span>
                )}
                {isClientView && assigned && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    <Play className="h-3 w-3 mr-1" />
                    Active Access
                  </span>
                )}
                {isDeveloper && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    <Zap className="h-3 w-3 mr-1" />
                    Manage
                  </span>
                )}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300">
                {product.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
                <Calendar className="h-4 w-4 mr-2" />
                <span className="font-medium text-gray-600 dark:text-gray-300">
                  Created {new Date(product.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
              <button className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-semibold transition-all duration-200 group-hover:translate-x-2 flex items-center focus:outline-none focus:ring-2 focus:ring-red-500 rounded-lg px-3 py-2 -ml-3 hover:bg-red-50 dark:hover:bg-red-900/20">
                {canAccess ? 'Explore APIs' : 'View APIs'}
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;