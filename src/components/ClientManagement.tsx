import React, { useState } from 'react';
import { Users, Plus, Settings, User, Calendar, Package, UserCheck, Shield } from 'lucide-react';
import { Client, Product } from '../types';
import CreateClientModal from './CreateClientModal';

interface ClientManagementProps {
  clients: Client[];
  products: Product[];
  onClientsUpdate: () => void;
  userToken: string;
}

const ClientManagement: React.FC<ClientManagementProps> = ({
  clients,
  products,
  onClientsUpdate,
  userToken,
}) => {
  const [showCreateClientModal, setShowCreateClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showProductMapping, setShowProductMapping] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const handleClientCreated = (client: Client) => {
    onClientsUpdate();
    setShowCreateClientModal(false);
  };

  const handleManageProducts = (client: Client) => {
    setSelectedClient(client);
    setSelectedProducts(client.assignedProducts);
    setShowProductMapping(true);
  };

  const handleSaveProductMapping = async () => {
    if (!selectedClient) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const clientIndex = clients.findIndex(c => c.id === selectedClient.id);
      if (clientIndex !== -1) {
        clients[clientIndex].assignedProducts = selectedProducts;
      }

      onClientsUpdate();
      setShowProductMapping(false);
      setSelectedClient(null);
    } catch (error) {
      console.error('Error updating product mapping:', error);
    }
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  if (clients.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="professional-card max-w-md mx-auto p-8">
          <div className="h-20 w-20 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow animate-pulse-glow">
            <Users className="h-10 w-10 text-white" />
          </div>
          <h3 className="heading-4 mb-4">No Clients Yet</h3>
          <p className="body mb-6">Create your first client to start managing access permissions.</p>
          <button
            onClick={() => setShowCreateClientModal(true)}
            className="btn-primary flex items-center mx-auto"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add First Client
          </button>
        </div>

        {showCreateClientModal && (
          <CreateClientModal
            onClose={() => setShowCreateClientModal(false)}
            onClientCreated={handleClientCreated}
            userToken={userToken}
          />
        )}
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="heading-2">Client Directory</h2>
        <button
          onClick={() => setShowCreateClientModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {clients.map((client) => (
          <div key={client.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl border border-gray-200 dark:border-gray-700 group cursor-pointer transform hover:scale-105 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="h-14 w-14 bg-gradient-to-br from-red-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                  <User className="h-8 w-8 text-white" />
                </div>
                <button
                  onClick={() => handleManageProducts(client)}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <Settings className="h-5 w-5" />
                </button>
              </div>

              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300">
                {client.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 font-mono text-sm bg-gray-50 dark:bg-gray-700/50 px-3 py-2 rounded-lg">{client.email}</p>

              <div className="flex items-center justify-between text-sm mb-6">
                <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                  <Package className="h-4 w-4 mr-2" />
                  <span className="font-semibold">
                    {client.assignedProducts.length} products
                  </span>
                </div>
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="font-medium">
                    {new Date(client.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleManageProducts(client)}
                  className="w-full px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 flex items-center justify-center"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Access
                </button>
                {client.assignedProducts.length > 0 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 w-full justify-center">
                    <UserCheck className="h-3 w-3 mr-1" />
                    Active Access
                  </span>
                )}
              </div>
            </div>
            
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Created {new Date(client.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Product Mapping Modal */}
      {showProductMapping && selectedClient && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 animate-scale-in">
            <div className="p-8 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 rounded-t-2xl">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Manage Product Access
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{selectedClient.name}</p>
                </div>
              </div>
            </div>

            <div className="p-8 max-h-96 overflow-y-auto bg-white dark:bg-gray-800">
              {products.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No products available to assign</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {products.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-start p-6 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-all duration-200 border-2 border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-600 group bg-gray-50 dark:bg-gray-700/30"
                    >
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => toggleProductSelection(product.id)}
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 dark:border-gray-600 rounded transition-all duration-200 mt-1"
                      />
                      <div className="ml-4 flex-1">
                        <div className="flex items-center mb-2">
                          <Package className="h-5 w-5 text-green-500 mr-2" />
                          <p className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                            {product.name}
                          </p>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="p-8 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4 bg-white dark:bg-gray-800">
              <button
                onClick={() => {
                  setShowProductMapping(false);
                  setSelectedClient(null);
                }}
                className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProductMapping}
                className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-green-600 to-blue-600 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg flex items-center"
              >
                <Shield className="h-5 w-5 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showCreateClientModal && (
        <CreateClientModal
          onClose={() => setShowCreateClientModal(false)}
          onClientCreated={handleClientCreated}
          userToken={userToken}
        />
      )}
    </div>
  );
};

export default ClientManagement;