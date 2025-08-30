import React, { useState } from 'react';
import { X, Upload, FileText, AlertCircle, CheckCircle, Code } from 'lucide-react';
import { API } from '../types';

interface PostmanImportModalProps {
  productId: string;
  onClose: () => void;
  onImport: (apis: API[]) => void;
}

const PostmanImportModal: React.FC<PostmanImportModalProps> = ({ productId, onClose, onImport }) => {
  const [collectionData, setCollectionData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [previewAPIs, setPreviewAPIs] = useState<API[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const parsePostmanCollection = (jsonData: any): API[] => {
    const apis: API[] = [];
    
    const processItem = (item: any, basePath = '') => {
      if (item.request) {
        // This is an API request
        const method = item.request.method || 'GET';
        const url = typeof item.request.url === 'string' 
          ? item.request.url 
          : item.request.url?.raw || '';
        
        // Extract endpoint from URL
        let endpoint = url;
        try {
          const urlObj = new URL(url);
          endpoint = urlObj.pathname + urlObj.search;
        } catch {
          // If URL parsing fails, try to extract path
          const pathMatch = url.match(/https?:\/\/[^\/]+(.+)/);
          endpoint = pathMatch ? pathMatch[1] : url;
        }

        // Extract headers
        const headers: Record<string, string> = {};
        if (item.request.header) {
          item.request.header.forEach((header: any) => {
            if (header.key && header.value) {
              headers[header.key] = header.value;
            }
          });
        }

        // Extract parameters
        const parameters: Record<string, string> = {};
        if (item.request.url?.query) {
          item.request.url.query.forEach((param: any) => {
            if (param.key && param.value) {
              parameters[param.key] = param.value;
            }
          });
        }

        // Extract request body
        let requestBody = '';
        if (item.request.body) {
          if (item.request.body.raw) {
            requestBody = item.request.body.raw;
          } else if (item.request.body.formdata) {
            requestBody = JSON.stringify(item.request.body.formdata, null, 2);
          }
        }

        // Create example response
        const responseExample = JSON.stringify({
          success: true,
          data: {},
          message: "Response from imported API"
        }, null, 2);

        const api: API = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          productId,
          name: item.name || `${method} ${endpoint}`,
          method: method as 'GET' | 'POST' | 'PUT' | 'DELETE',
          endpoint,
          description: item.request.description || `Imported from Postman: ${item.name}`,
          headers,
          parameters,
          requestBody: requestBody || undefined,
          responseExample,
          createdAt: new Date().toISOString(),
        };

        apis.push(api);
      } else if (item.item) {
        // This is a folder, process its items
        item.item.forEach((subItem: any) => {
          processItem(subItem, basePath);
        });
      }
    };

    // Handle both collection formats
    if (jsonData.item) {
      jsonData.item.forEach((item: any) => processItem(item));
    } else if (jsonData.collection?.item) {
      jsonData.collection.item.forEach((item: any) => processItem(item));
    } else if (Array.isArray(jsonData)) {
      jsonData.forEach((item: any) => processItem(item));
    }

    return apis;
  };

  const handlePreview = () => {
    setError('');
    setLoading(true);

    try {
      const jsonData = JSON.parse(collectionData);
      const parsedAPIs = parsePostmanCollection(jsonData);
      
      if (parsedAPIs.length === 0) {
        setError('No valid API requests found in the collection. Please check the format.');
        setLoading(false);
        return;
      }

      setPreviewAPIs(parsedAPIs);
      setShowPreview(true);
    } catch (err) {
      setError('Invalid JSON format. Please check your Postman collection export.');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    setLoading(true);
    
    // Simulate import process
    setTimeout(() => {
      onImport(previewAPIs);
      setLoading(false);
    }, 1000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setCollectionData(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-200/20 dark:border-gray-700/20">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg mr-4">
              <Upload className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Import from Postman
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Import your Postman collection to create APIs automatically</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)] bg-gray-50/50 dark:bg-gray-900/50">
          {!showPreview ? (
            <div className="space-y-6">
              {/* Instructions */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  How to export from Postman:
                </h4>
                <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-2 list-decimal list-inside">
                  <li>Open your Postman collection</li>
                  <li>Click the "..." menu next to your collection name</li>
                  <li>Select "Export"</li>
                  <li>Choose "Collection v2.1" format</li>
                  <li>Copy the JSON content or upload the file below</li>
                </ol>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Upload Collection File
                </label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-red-500 dark:hover:border-red-400 transition-colors bg-white dark:bg-gray-800">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Drag and drop your Postman collection file here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer inline-flex items-center"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Choose File
                  </label>
                </div>
              </div>

              <div className="text-center text-gray-500 dark:text-gray-400 font-semibold">
                <span>or</span>
              </div>

              {/* JSON Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Paste Collection JSON
                </label>
                <textarea
                  value={collectionData}
                  onChange={(e) => setCollectionData(e.target.value)}
                  rows={12}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-mono resize-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 text-gray-900 dark:text-gray-100"
                  placeholder="Paste your Postman collection JSON here..."
                />
              </div>

              {error && (
                <div className="flex items-center p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                  <AlertCircle className="h-5 w-5 text-red-500 mr-3" />
                  <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  Preview: {previewAPIs.length} APIs found
                </h4>
                <button
                  onClick={() => setShowPreview(false)}
                  className="btn-outline text-sm"
                >
                  Edit Collection
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                {previewAPIs.map((api, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold text-white mr-3 ${
                          api.method === 'GET' ? 'bg-green-500' :
                          api.method === 'POST' ? 'bg-blue-500' :
                          api.method === 'PUT' ? 'bg-yellow-500' :
                          api.method === 'DELETE' ? 'bg-red-500' : 'bg-gray-500'
                        }`}>
                          {api.method}
                        </span>
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100">{api.name}</h5>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-mono bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600">
                      {api.endpoint}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">{api.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4 bg-white dark:bg-gray-800">
          <button
            onClick={onClose}
            className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Cancel
          </button>
          {!showPreview ? (
            <button
              onClick={handlePreview}
              disabled={!collectionData.trim() || loading}
              className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Parsing...
                </div>
              ) : (
                <>
                  <Code className="h-5 w-5 mr-2" />
                  Preview APIs
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleImport}
              disabled={loading}
              className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Importing...
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 mr-2" />
                  Import {previewAPIs.length} APIs
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostmanImportModal;