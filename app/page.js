'use client'

import { useState } from 'react'

export default function Home() {
  const [campaignId, setCampaignId] = useState('')
  const [campaignName, setCampaignName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!campaignId || !campaignName) {
      setMessage('Please fill in both fields')
      setMessageType('error')
      return
    }

    setIsLoading(true)
    setMessage('')

    try {
      // Replace this URL with your actual API endpoint
      const response = await fetch('/api/update-campaign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          campaignId,
          campaignName,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Campaign updated successfully!')
        setMessageType('success')
        setCampaignId('')
        setCampaignName('')
      } else {
        setMessage(data.error || 'Failed to update campaign')
        setMessageType('error')
      }
    } catch (error) {
      setMessage('An error occurred while updating the campaign')
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Campaign Updater
            </h1>
            <p className="text-gray-600">
              Update your campaign information
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="campaignId" className="block text-sm font-medium text-gray-700 mb-2">
                Campaign ID
              </label>
              <input
                type="text"
                id="campaignId"
                value={campaignId}
                onChange={(e) => setCampaignId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter campaign ID"
                required
              />
            </div>

            <div>
              <label htmlFor="campaignName" className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                id="campaignName"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter campaign name"
                required
              />
            </div>

            {message && (
              <div className={`p-4 rounded-lg ${
                messageType === 'success' 
                  ? 'bg-green-50 text-green-800 border border-green-200' 
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Updating...' : 'Update Campaign'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
} 