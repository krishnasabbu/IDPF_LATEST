import React, { useState, useEffect } from 'react';
import { Package, Menu } from 'lucide-react';
import { User, Product } from '../types';
import { mockProducts, mockClients } from '../data/mockData';
import ProductList from './ProductList';
import APIExplorer from './APIExplorer';
import Sidebar from './Sidebar';
import TopNavigation from './TopNavigation';
import DashboardCards, { getClientDashboardCards } from './DashboardCards';
import { Chatbot } from './chatbot';

interface ClientDashboardProps {
  user: User;
  onLogout: () => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user, onLogout }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [assignedProducts, setAssignedProducts] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProducts(mockProducts);
      
      const client = mockClients.find(c => c.email === user.email);
      setAssignedProducts(client ? client.assignedProducts : []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const isProductAssigned = (productId: string) => {
    return assignedProducts.includes(productId);
  };

  const sidebarItems = [
    {
      id: 'products',
      name: 'Products',
      icon: Package,
      action: () => setSelectedProduct(null),
      active: !selectedProduct,
    },
  ];

  if (loading) {
    return (
      <div className="layout-container min-h-screen flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent-200 dark:border-accent-700"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-600 absolute top-0 left-0"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full animate-pulse shadow-glow"></div>
          </div>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const dashboardCards = getClientDashboardCards(
    products.length,
    assignedProducts.length,
    products.length - assignedProducts.length
  );

  return (
    <div className="layout-container min-h-screen">
      <TopNavigation
        user={user}
        onLogout={onLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onUpdateProfile={(updatedUser) => {
          console.log('Profile updated:', updatedUser);
        }}
      />
      
      <div className="flex h-[calc(100vh-80px)] overflow-hidden">
      <Sidebar
        items={sidebarItems}
        user={user}
        onLogout={onLogout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
        activeItem={selectedProduct ? 'api-explorer' : 'products'}
      />

      <div className="flex-1 flex flex-col overflow-hidden ml-0 lg:ml-0">
        {/* Mobile header */}
        <header className="wells-panel shadow-professional border-b border-accent-200/50 dark:border-accent-800/50 lg:hidden">
          <div className="wells-container">
            <div className="flex justify-between items-center py-4">
              <h1 className="heading-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                {selectedProduct ? selectedProduct.name : 'Client Portal'}
              </h1>
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-3 rounded-xl text-accent-500 dark:text-accent-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-accent-100 dark:hover:bg-accent-800 transition-all duration-200 focus-ring"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="wells-container py-8">
            {!selectedProduct ? (
              <div className="animate-in">
                <div className="mb-8">
                  <h1 className="heading-1 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                    Welcome back, {user.name}
                  </h1>
                  <p className="body-large text-accent-600 dark:text-accent-400">
                    Access your assigned products and explore professional APIs
                  </p>
                </div>
                
                <DashboardCards cards={dashboardCards} />
                
                <ProductList
                  products={filteredProducts}
                  onSelectProduct={setSelectedProduct}
                  assignedProducts={assignedProducts}
                  isClientView={true}
                />
              </div>
            ) : (
              <div className="animate-in">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-4 flex items-center font-semibold transition-colors duration-200 focus-ring rounded-lg px-3 py-2 -ml-3 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                    >
                      ← Back to Products
                    </button>
                    <h1 className="heading-2 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                      {selectedProduct.name}
                    </h1>
                    <p className="body-large mb-4">{selectedProduct.description}</p>
                    {!isProductAssigned(selectedProduct.id) && (
                      <div className="badge-warning inline-flex items-center">
                        <Eye className="h-4 w-4 mr-2" />
                        <span className="text-sm font-semibold">View-only mode - Contact admin for access</span>
                      </div>
                    )}
                    {isProductAssigned(selectedProduct.id) && (
                      <div className="badge-success inline-flex items-center">
                        <Play className="h-4 w-4 mr-2" />
                        <span className="text-sm font-semibold">Full API access granted</span>
                      </div>
                    )}
                  </div>
                </div>
                <APIExplorer
                  productId={selectedProduct.id}
                  canExecute={isProductAssigned(selectedProduct.id)}
                  userToken={user.token}
                />
              </div>
            )}
          </div>
        </main>
        </div>
        <div className="fixed bottom-6 right-6 z-50">
          <Chatbot/>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;