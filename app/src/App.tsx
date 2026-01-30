import React, { useState, useEffect } from 'react';
import { generateResponses } from './utils/generator';
import type { BusinessDetails, ReviewDetails, ResponseOption } from './utils/generator';
import { Copy, RefreshCw, Star, Info, CheckCircle, MapPin, Briefcase, User, MessageSquare } from 'lucide-react';

function App() {
  const [business, setBusiness] = useState<BusinessDetails>(() => {
    const saved = localStorage.getItem('reviewboost_business');
    return saved ? JSON.parse(saved) : {
      name: '',
      location: '',
      services: [''],
    };
  });

  useEffect(() => {
    localStorage.setItem('reviewboost_business', JSON.stringify(business));
  }, [business]);

  const [review, setReview] = useState<ReviewDetails>({
    reviewerName: '',
    reviewText: '',
    rating: 5,
  });

  const [responses, setResponses] = useState<ResponseOption[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleBusinessChange = (field: keyof BusinessDetails, value: any) => {
    setBusiness(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceChange = (index: number, value: string) => {
    const newServices = [...business.services];
    newServices[index] = value;
    setBusiness(prev => ({ ...prev, services: newServices }));
  };

  const addService = () => {
    setBusiness(prev => ({ ...prev, services: [...prev.services, ''] }));
  };

  const removeService = (index: number) => {
    setBusiness(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = generateResponses(business, review);
    setResponses(generated);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">ReviewBoost SEO</h1>
          <p className="text-gray-600">Generate SEO-optimized responses to your Google reviews in seconds.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Input Forms */}
          <div className="space-y-8">
            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-4 text-blue-600">
                <Briefcase className="mr-2" size={20} />
                <h2 className="text-xl font-semibold">Business Information</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                  <input
                    type="text"
                    value={business.name}
                    onChange={(e) => handleBusinessChange('name', e.target.value)}
                    placeholder="e.g. Sunny Day Plumbing"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location (City, Area)</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={business.location}
                      onChange={(e) => handleBusinessChange('location', e.target.value)}
                      placeholder="e.g. Austin, TX"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Key Services (for SEO)</label>
                  {business.services.map((service, index) => (
                    <div key={index} className="flex mb-2">
                      <input
                        type="text"
                        value={service}
                        onChange={(e) => handleServiceChange(index, e.target.value)}
                        placeholder="e.g. Water Heater Repair"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                      {business.services.length > 1 && (
                        <button
                          onClick={() => removeService(index)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addService}
                    className="text-sm text-blue-600 hover:underline font-medium"
                  >
                    + Add another service
                  </button>
                </div>
              </div>
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-4 text-green-600">
                <MessageSquare className="mr-2" size={20} />
                <h2 className="text-xl font-semibold">Review Details</h2>
              </div>
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reviewer Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={review.reviewerName}
                      onChange={(e) => setReview({ ...review, reviewerName: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReview({ ...review, rating: star })}
                        className={`p-1 transition-colors ${review.rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        <Star fill={review.rating >= star ? 'currentColor' : 'none'} size={28} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Review Text (Optional)</label>
                  <textarea
                    value={review.reviewText}
                    onChange={(e) => setReview({ ...review, reviewText: e.target.value })}
                    placeholder="Paste the review here for context..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center"
                >
                  <RefreshCw className="mr-2" size={20} />
                  Generate Responses
                </button>
              </form>
            </section>
          </div>

          {/* Right Column: Results */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span>Generated Responses</span>
              {responses.length > 0 && (
                <span className="text-sm font-normal bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  {responses.length} options
                </span>
              )}
            </h2>

            {responses.length === 0 ? (
              <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500">
                <p>Fill in the details and click "Generate Responses" to see magic happen.</p>
              </div>
            ) : (
              responses.map((option) => (
                <div key={option.id} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 relative group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      {option.type} Style
                    </span>
                    <button
                      onClick={() => copyToClipboard(option.text, option.id)}
                      className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                      title="Copy to clipboard"
                    >
                      {copiedId === option.id ? <CheckCircle className="text-green-500" size={20} /> : <Copy size={20} />}
                    </button>
                  </div>
                  <p className="text-gray-800 leading-relaxed pr-8">{option.text}</p>
                </div>
              ))
            )}

            <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <div className="flex items-center mb-3 text-blue-800">
                <Info className="mr-2" size={20} />
                <h3 className="font-bold">SEO & Review Best Practices</h3>
              </div>
              <ul className="text-sm text-blue-900 space-y-2 list-disc pl-5">
                <li><strong>Keyword Integration:</strong> Use your city name and service names naturally in your responses.</li>
                <li><strong>Freshness:</strong> Try to respond within 24-48 hours. Google values active engagement.</li>
                <li><strong>Handle Negatives:</strong> For 1-3 star reviews, apologize and offer to move the conversation to phone/email. This shows you care.</li>
                <li><strong>Review Quantity:</strong> Encourage happy customers to leave reviews; it's one of the strongest local SEO signals.</li>
                <li><strong>Personalize:</strong> Always use the customer's name if they provided it.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
