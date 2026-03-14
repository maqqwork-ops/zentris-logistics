import { Phone, MapPin, CheckCircle } from 'lucide-react';

export default function Quote() {
  return (
    <div className="bg-neutral min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Get a 3PL Quote in 24 Hours</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us about your logistics needs, and our team will provide a customized pricing plan designed to help you scale.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 bg-primary p-10 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-6">Why Zentris Logistics?</h2>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>99% order accuracy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>Same day fulfillment available</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>Midwest distribution hub</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>Scalable warehouse space</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-6 pt-8 border-t border-white/20">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-accent mr-3" />
                  <span className="font-bold">847-650-6404</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-accent mr-3" />
                  <span>Elgin, Illinois</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 p-10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quote-name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input type="text" id="quote-name" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="quote-company" className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                    <input type="text" id="quote-company" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="Acme Corp" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quote-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input type="email" id="quote-email" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input type="tel" id="quote-phone" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="(555) 123-4567" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quote-volume" className="block text-sm font-medium text-gray-700 mb-1">Monthly Order Volume</label>
                    <select id="quote-volume" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary">
                      <option value="">Select volume...</option>
                      <option>Less than 500</option>
                      <option>500 - 2,500</option>
                      <option>2,500 - 10,000</option>
                      <option>10,000+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-pallets" className="block text-sm font-medium text-gray-700 mb-1">Pallets Stored</label>
                    <select id="quote-pallets" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary">
                      <option value="">Select pallets...</option>
                      <option>1 - 50</option>
                      <option>51 - 250</option>
                      <option>251 - 1,000</option>
                      <option>1,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Services Needed (Select all that apply)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                      <span className="ml-2 text-sm text-gray-700">Warehousing</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                      <span className="ml-2 text-sm text-gray-700">Order Fulfillment</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                      <span className="ml-2 text-sm text-gray-700">Amazon FBA Prep</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                      <span className="ml-2 text-sm text-gray-700">Freight & Distribution</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="quote-message" className="block text-sm font-medium text-gray-700 mb-1">Additional Details</label>
                  <textarea id="quote-message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="Tell us about your specific logistics needs, current pain points, or integrations required (e.g., Shopify)..."></textarea>
                </div>
                
                <button type="button" className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-4 px-4 rounded-md transition-colors shadow-md text-lg">
                  Get My Logistics Quote
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting this form, you agree to our privacy policy. We'll never share your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
