'use client'

import { useState, useEffect } from 'react'
import { Key, Eye, EyeOff } from 'lucide-react'

interface ApiKeyManagerProps {
  apiKey: string
  setApiKey: (key: string) => void
  service: 'recipe' | 'blog'
}

export function ApiKeyManager({ apiKey, setApiKey, service }: ApiKeyManagerProps) {
  const [showKey, setShowKey] = useState(false)
  const [useDefaultKey, setUseDefaultKey] = useState(true)
  const [customKey, setCustomKey] = useState('')

  useEffect(() => {
    // Load saved preference from localStorage
    const savedPreference = localStorage.getItem(`use-default-key-${service}`)
    const savedCustomKey = localStorage.getItem(`custom-api-key-${service}`)
    
    if (savedPreference === 'false' && savedCustomKey) {
      setUseDefaultKey(false)
      setCustomKey(savedCustomKey)
      setApiKey(savedCustomKey)
    } else {
      setUseDefaultKey(true)
      setApiKey('default-key') // This will be handled by the backend
    }
  }, [service, setApiKey])

  const handleToggleKeyType = (useDefault: boolean) => {
    setUseDefaultKey(useDefault)
    localStorage.setItem(`use-default-key-${service}`, useDefault.toString())
    
    if (useDefault) {
      setApiKey('default-key')
    } else {
      setApiKey(customKey)
    }
  }

  const handleCustomKeyChange = (key: string) => {
    setCustomKey(key)
    localStorage.setItem(`custom-api-key-${service}`, key)
    if (!useDefaultKey) {
      setApiKey(key)
    }
  }

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        <div className="flex items-center space-x-2">
          <Key className="h-4 w-4" />
          <span>API Key Configuration</span>
        </div>
      </label>
      
      <div className="space-y-4">
        {/* Default Key Option */}
        <div className="flex items-center space-x-3">
          <input
            type="radio"
            id={`default-${service}`}
            name={`api-key-type-${service}`}
            checked={useDefaultKey}
            onChange={() => handleToggleKeyType(true)}
            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
          />
          <label htmlFor={`default-${service}`} className="flex-1">
            <div className="text-sm font-medium text-gray-700">Use Default API Key</div>
            <div className="text-xs text-gray-500">
              Use our provided API key (recommended for quick testing)
            </div>
          </label>
        </div>

        {/* Custom Key Option */}
        <div className="flex items-center space-x-3">
          <input
            type="radio"
            id={`custom-${service}`}
            name={`api-key-type-${service}`}
            checked={!useDefaultKey}
            onChange={() => handleToggleKeyType(false)}
            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
          />
          <label htmlFor={`custom-${service}`} className="flex-1">
            <div className="text-sm font-medium text-gray-700">Use Your Own API Key</div>
            <div className="text-xs text-gray-500">
              Use your personal Google AI Studio API key for unlimited usage
            </div>
          </label>
        </div>

        {/* Custom Key Input */}
        {!useDefaultKey && (
          <div className="ml-7 mt-3">
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={customKey}
                onChange={(e) => handleCustomKeyChange(e.target.value)}
                placeholder="Enter your Google AI Studio API key"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                {showKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Get your API key from{' '}
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:underline"
              >
                Google AI Studio
              </a>
            </p>
          </div>
        )}

        {/* Status Indicator */}
        <div className="ml-7">
          <div className="flex items-center space-x-2 text-xs">
            <div className={`w-2 h-2 rounded-full ${
              useDefaultKey 
                ? 'bg-green-500' 
                : customKey.trim() 
                  ? 'bg-green-500' 
                  : 'bg-yellow-500'
            }`}></div>
            <span className="text-gray-600">
              {useDefaultKey 
                ? 'Using default API key' 
                : customKey.trim() 
                  ? 'Using your custom API key' 
                  : 'Custom API key required'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}