import React, { useState, useEffect } from 'react';
import { Package, Users, Menu, Plus } from 'lucide-react';
import { User, Product, Client } from '../types';
import { mockProducts, mockClients, mockAPIs } from '../data/mockData';
import ProductList from './ProductList';
import APIExplorer from './APIExplorer';
import ClientManagement from './ClientManagement';
import Sidebar from './Sidebar';
import CreateProductModal from './CreateProductModal';
import TopNavigation from './TopNavigation';
import DashboardCards, { getDeveloperDashboardCards } from './DashboardCards';

interface DeveloperDashboardProps {
  user: User;
  onLogout: () => void;
}

const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'clients'>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showCreateProductModal, setShowCreateProductModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchClients();
  }, []);

  const fetchProducts = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProducts([...mockProducts]);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setClients([...mockClients]);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const handleProductCreated = (product: Product) => {
    setProducts(prev => [...prev, product]);
    setShowCreateProductModal(false);
  };

  const sidebarItems = [
    {
      id: 'products',
      name: 'Products',
      icon: Package,
      action: () => {
        setActiveTab('products');
        setSelectedProduct(null);
      },
      active: activeTab === 'products' && !selectedProduct,
    },
    {
      id: 'clients',
      name: 'Clients',
      icon: Users,
      action: () => {
        setActiveTab('clients');
        setSelectedProduct(null);
      },
      active: activeTab === 'clients',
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

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const dashboardCards = getDeveloperDashboardCards(
    products.length,
    mockAPIs.length,
    clients.length
  );

  const renderContent = () => {
    if (selectedProduct) {
      return (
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
              <p className="body-large">{selectedProduct.description}</p>
            </div>
          </div>
          <APIExplorer
            productId={selectedProduct.id}
            canExecute={true}
            userToken={user.token}
            isDeveloper={true}
            onAPICreated={(api) => {
              // Handle API creation if needed
            }}
          />
        </div>
      );
    }

    if (activeTab === 'products') {
      return (
        <div className="animate-in">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-red-600 to-yellow-600 bg-clip-text text-transparent">
                  API Products
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Manage your API products and their endpoints
                </p>
              </div>
              <button
                onClick={() => setShowCreateProductModal(true)}
                className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Product
              </button>
            </div>
          </div>
          
          <DashboardCards cards={dashboardCards} />
          
          <ProductList
            products={filteredProducts}
            onSelectProduct={setSelectedProduct}
            isDeveloper={true}
          />
        </div>
      );
    }

    return (
      <div className="animate-in">
        <div className="mb-8">
          <div>
            <h1 className="heading-1 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Client Management
            </h1>
            <p className="body-large text-accent-600 dark:text-accent-400">
              Manage clients and their product access permissions
            </p>
          </div>
        </div>
        
        <DashboardCards cards={dashboardCards} />
        
        <ClientManagement
          clients={filteredClients}
          products={products}
          onClientsUpdate={fetchClients}
          userToken={user.token}
        />
      </div>
    );
  };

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
        activeItem={selectedProduct ? 'api-explorer' : activeTab}
      />

      <div className="flex-1 flex flex-col overflow-hidden ml-0 lg:ml-0">
        {/* Mobile header */}
        <header className="wells-panel shadow-professional border-b border-accent-200/50 dark:border-accent-800/50 lg:hidden">
          <div className="wells-container">
            <div className="flex justify-between items-center py-4">
              <h1 className="heading-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Developer Portal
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
            {renderContent()}
          </div>
        </main>
      </div>
      </div>

      {showCreateProductModal && (
        <CreateProductModal
          onClose={() => setShowCreateProductModal(false)}
          onProductCreated={handleProductCreated}
          userToken={user.token}
        />
      )}
    </div>
  );
};

export default DeveloperDashboard;