import React, { useState, useEffect } from 'react';
import { Plus, Play, Code, Download, Upload, Search, Filter, Settings, Copy, Check, Eye, EyeOff, Key, Database, Globe } from 'lucide-react';
import { API } from '../types';
import { mockAPIs, mockExecuteAPI } from '../data/mockData';
import CreateAPIModal from './CreateAPIModal';
import PostmanImportModal from './PostmanImportModal';

interface APIExplorerProps {
  productId: string;
  canExecute: boolean;
  userToken: string;
  isDeveloper?: boolean;
  onAPICreated?: (api: API) => void;
}

const APIExplorer: React.FC<APIExplorerProps> = ({
  productId,
  canExecute,
  userToken,
  isDeveloper = false,
  onAPICreated,
}) => {
  const [apis, setApis] = useState<API[]>([]);
  const [selectedAPI, setSelectedAPI] = useState<API | null>(null);
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [requestBody, setRequestBody] = useState('');
  const [headers, setHeaders] = useState<Record<string, string>>({});
  const [parameters, setParameters] = useState<Record<string, string>>({});
  const [showHeaders, setShowHeaders] = useState(false);
  const [showParams, setShowParams] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState<'none' | 'bearer' | 'basic' | 'api-key'>('none');
  const [authToken, setAuthToken] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [apiKeyHeader, setApiKeyHeader] = useState('X-API-Key');

  useEffect(() => {
    fetchAPIs();
  }, [productId]);

  useEffect(() => {
    if (selectedAPI) {
      setRequestBody(selectedAPI.requestBody || '');
      setHeaders(selectedAPI.headers || {});
      setParameters(selectedAPI.parameters || {});
    }
  }, [selectedAPI]);

  const fetchAPIs = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const productAPIs = mockAPIs.filter(api => api.productId === productId);
      setApis(productAPIs);
      if (productAPIs.length > 0 && !selectedAPI) {
        setSelectedAPI(productAPIs[0]);
      }
    } catch (error) {
      console.error('Error fetching APIs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteAPI = async () => {
    if (!selectedAPI || !canExecute) return;

    setExecuting(true);
    setResponse(null);

    try {
      const result = await mockExecuteAPI(selectedAPI.id) as any;
      setResponse(result.response);
    } catch (error) {
      setResponse({
        status: 500,
        statusText: 'Error',
        data: { error: 'Failed to execute API' },
        headers: {},
        executedAt: new Date().toISOString(),
      });
    } finally {
      setExecuting(false);
    }
  };

  const handleAPICreated = (api: API) => {
    setApis(prev => [...prev, api]);
    setSelectedAPI(api);
    setShowCreateModal(false);
    if (onAPICreated) {
      onAPICreated(api);
    }
  };

  const handleImportAPIs = (importedAPIs: API[]) => {
    setApis(prev => [...prev, ...importedAPIs]);
    setShowImportModal(false);
    if (importedAPIs.length > 0) {
      setSelectedAPI(importedAPIs[0]);
    }
  };

  const handleExportCollection = () => {
    const collection = {
      info: {
        name: `Product ${productId} APIs`,
        description: 'Exported from IDPF Platform',
        schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
      },
      item: apis.map(api => ({
        name: api.name,
        request: {
          method: api.method,
          header: Object.entries(api.headers).map(([key, value]) => ({
            key,
            value,
            type: 'text'
          })),
          url: {
            raw: `{{baseUrl}}${api.endpoint}`,
            host: ['{{baseUrl}}'],
            path: api.endpoint.split('/').filter(Boolean)
          },
          body: api.requestBody ? {
            mode: 'raw',
            raw: api.requestBody,
            options: {
              raw: {
                language: 'json'
              }
            }
          } : undefined
        },
        response: []
      }))
    };

    const blob = new Blob([JSON.stringify(collection, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `product-${productId}-apis-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyResponse = () => {
    if (response) {
      navigator.clipboard.writeText(JSON.stringify(response.data, null, 2));
      setCopiedResponse(true);
      setTimeout(() => setCopiedResponse(false), 2000);
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-green-500 text-white';
      case 'POST': return 'bg-orange-500 text-white';
      case 'PUT': return 'bg-blue-500 text-white';
      case 'DELETE': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const filteredAPIs = apis.filter(api => {
    const matchesSearch = api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         api.endpoint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = methodFilter === 'all' || api.method === methodFilter;
    return matchesSearch && matchesMethod;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Left Sidebar - API List */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-lg">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">APIs</h2>
            {isDeveloper && (
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowImportModal(true)}
                  className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Import from Postman"
                >
                  <Upload className="h-4 w-4" />
                </button>
                <button
                  onClick={handleExportCollection}
                  className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Export Collection"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="p-2 text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
                  title="Create API"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search APIs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            />
          </div>


          {/* Method Filter */}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="all">All Methods</option>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        {/* API List */}
        <div className="flex-1 overflow-y-auto">
          {filteredAPIs.length === 0 ? (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              {searchQuery ? `No APIs found matching "${searchQuery}"` : 'No APIs found'}
            </div>
          ) : (
            <div className="p-2">
              {filteredAPIs.map((api) => (
                <button
                  key={api.id}
                  onClick={() => setSelectedAPI(api)}
                  className={`w-full p-3 mb-2 text-left rounded-lg border transition-all ${
                    selectedAPI?.id === api.id
                      ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-700'
                      : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getMethodColor(api.method)}`}>
                      {api.method}
                    </span>
                  </div>
                  <div className="font-medium text-gray-900 dark:text-gray-100 mb-1 truncate">
                    {api.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-mono truncate">
                    {api.endpoint}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 min-w-0">
        {selectedAPI ? (
          <>
            {/* API Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded ${getMethodColor(selectedAPI.method)}`}>
                    {selectedAPI.method}
                  </span>
                  <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {selectedAPI.name}
                  </h1>
                </div>
                {canExecute && (
                  <button
                    onClick={handleExecuteAPI}
                    disabled={executing}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    {executing ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                    <span>{executing ? 'Sending...' : 'Send'}</span>
                  </button>
                )}
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">
                  {selectedAPI.endpoint}
                </code>
              </div>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {selectedAPI.description}
              </p>
            </div>

            {/* Request Section */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                <div className="space-y-6">
                  {/* Headers */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => setShowHeaders(!showHeaders)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <Globe className="h-5 w-5 text-indigo-500" />
                        <span className="font-semibold text-gray-900 dark:text-gray-100">Headers</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">{Object.keys(headers).length} headers</span>
                        {showHeaders ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </div>
                    </button>
                    {showHeaders && (
                      <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700/30">
                        <div className="space-y-3">
                          {Object.entries(headers).map(([key, value], index) => (
                            <div key={index} className="grid grid-cols-2 gap-4">
                              <input
                                type="text"
                                value={key}
                                onChange={(e) => {
                                  const newHeaders = { ...headers };
                                  delete newHeaders[key];
                                  newHeaders[e.target.value] = value;
                                  setHeaders(newHeaders);
                                }}
                                className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Header name"
                              />
                              <input
                                type="text"
                                value={value}
                                onChange={(e) => setHeaders({ ...headers, [key]: e.target.value })}
                                className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Header value"
                              />
                            </div>
                          ))}
                          <button
                            onClick={() => setHeaders({ ...headers, '': '' })}
                            className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                          >
                            + Add Header
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Authorization */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => setShowAuth(!showAuth)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <Key className="h-5 w-5 text-indigo-500" />
                        <span className="font-semibold text-gray-900 dark:text-gray-100">Authorization</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">{authType}</span>
                        {showAuth ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </div>
                    </button>
                    {showAuth && (
                      <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700/30">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Type
                            </label>
                            <select
                              value={authType}
                              onChange={(e) => setAuthType(e.target.value as any)}
                              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            >
                              <option value="none">No Auth</option>
                              <option value="bearer">Bearer Token</option>
                              <option value="basic">Basic Auth</option>
                              <option value="api-key">API Key</option>
                            </select>
                          </div>
                          
                          {authType === 'bearer' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Token
                              </label>
                              <input
                                type="password"
                                value={authToken}
                                onChange={(e) => setAuthToken(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Enter bearer token"
                              />
                            </div>
                          )}
                          
                          {authType === 'basic' && (
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                  Username
                                </label>
                                <input
                                  type="text"
                                  value={authUsername}
                                  onChange={(e) => setAuthUsername(e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="Username"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                  Password
                                </label>
                                <input
                                  type="password"
                                  value={authPassword}
                                  onChange={(e) => setAuthPassword(e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="Password"
                                />
                              </div>
                            </div>
                          )}
                          
                          {authType === 'api-key' && (
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                  Key
                                </label>
                                <input
                                  type="text"
                                  value={apiKeyHeader}
                                  onChange={(e) => setApiKeyHeader(e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="X-API-Key"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                  Value
                                </label>
                                <input
                                  type="password"
                                  value={apiKey}
                                  onChange={(e) => setApiKey(e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="Enter API key"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Parameters */}
                  {Object.keys(parameters).length > 0 && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <button
                        onClick={() => setShowParams(!showParams)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <Settings className="h-5 w-5 text-indigo-500" />
                          <span className="font-semibold text-gray-900 dark:text-gray-100">Query Parameters</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500 dark:text-gray-400">{Object.keys(parameters).length} params</span>
                          {showParams ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </div>
                      </button>
                      {showParams && (
                        <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700/30">
                          <div className="space-y-3">
                            {Object.entries(parameters).map(([key, value], index) => (
                              <div key={index} className="grid grid-cols-2 gap-4">
                                <input
                                  type="text"
                                  value={key}
                                  onChange={(e) => {
                                    const newParams = { ...parameters };
                                    delete newParams[key];
                                    newParams[e.target.value] = value;
                                    setParameters(newParams);
                                  }}
                                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="Parameter name"
                                />
                                <input
                                  type="text"
                                  value={value}
                                  onChange={(e) => setParameters({ ...parameters, [key]: e.target.value })}
                                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                  placeholder="Parameter value"
                                />
                              </div>
                            ))}
                            <button
                              onClick={() => setParameters({ ...parameters, '': '' })}
                              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                            >
                              + Add Parameter
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Request Body */}
                  {(selectedAPI.method === 'POST' || selectedAPI.method === 'PUT') && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="w-full flex items-center justify-between p-4 text-left">
                        <div className="flex items-center space-x-3">
                          <Database className="h-5 w-5 text-indigo-500" />
                          <span className="font-semibold text-gray-900 dark:text-gray-100">Request Body</span>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">JSON</span>
                      </div>
                      <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700/30">
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600">
                          <textarea
                            value={requestBody}
                            onChange={(e) => setRequestBody(e.target.value)}
                            rows={8}
                            className="w-full p-4 bg-transparent border-none resize-none focus:ring-0 text-sm font-mono text-gray-800 dark:text-gray-200 focus:outline-none"
                            placeholder="Enter request body (JSON)..."
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Response Section */}
                  {response ? (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Code className="h-5 w-5 text-indigo-500" />
                            <span className="font-semibold text-gray-900 dark:text-gray-100">Response</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded ${
                              response.status >= 200 && response.status < 300
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                            }`}>
                              {response.status} {response.statusText}
                            </span>
                            <button
                              onClick={copyResponse}
                              className="p-1 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                              title="Copy response"
                            >
                              {copiedResponse ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-gray-700/30">
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4">
                          <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono overflow-x-auto">
                            {JSON.stringify(response.data, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3">
                          <Code className="h-5 w-5 text-indigo-500" />
                          <span className="font-semibold text-gray-900 dark:text-gray-100">Example Response</span>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-gray-700/30">
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4">
                          <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono overflow-x-auto">
                            {selectedAPI.responseExample}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Select an API
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Choose an API from the sidebar to view its documentation and test it
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateAPIModal
          productId={productId}
          onClose={() => setShowCreateModal(false)}
          onAPICreated={handleAPICreated}
          userToken={userToken}
        />
      )}

      {showImportModal && (
        <PostmanImportModal
          productId={productId}
          onClose={() => setShowImportModal(false)}
          onImport={handleImportAPIs}
        />
      )}
    </div>
  );
};

export default APIExplorer;