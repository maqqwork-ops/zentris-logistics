import { Link } from 'react-router-dom';
import { CheckCircle, ShoppingCart, RefreshCw, Zap } from 'lucide-react';

export default function OrderFulfillment() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Ecommerce Order Fulfillment</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            End-to-end fulfillment services for Shopify brands, Amazon sellers, and DTC companies. Fast, accurate, and scalable.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Order fulfillment process" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Accuracy</p>
                <p className="text-2xl font-bold text-accent">99.8% Rate</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-primary mb-6">Seamless Ecommerce Integration</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We integrate directly with your shopping cart to automate the fulfillment process. From the moment an order is placed to the moment it arrives at your customer's door, we handle the logistics so you can focus on growth.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Pick & Pack / Same Day Shipping</h4>
                    <p className="text-gray-600">Orders placed before our daily cutoff are picked, packed, and shipped the same day.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Shopify & Amazon Integration</h4>
                    <p className="text-gray-600">Direct API integrations with major ecommerce platforms for automated order flow.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Returns Processing</h4>
                    <p className="text-gray-600">Efficient handling of customer returns, quality inspection, and restocking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amazon FBA Prep */}
      <section className="py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">Amazon FBA Prep Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Selling on Amazon? We ensure your inventory meets strict FBA requirements before it reaches Amazon's fulfillment centers, avoiding costly delays and penalties.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <CheckCircle className="w-8 h-8 text-accent mx-auto mb-4" />
              <h4 className="font-bold text-gray-900">FNSKU Labeling</h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <CheckCircle className="w-8 h-8 text-accent mx-auto mb-4" />
              <h4 className="font-bold text-gray-900">Polybagging</h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <CheckCircle className="w-8 h-8 text-accent mx-auto mb-4" />
              <h4 className="font-bold text-gray-900">Kitting & Bundling</h4>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <CheckCircle className="w-8 h-8 text-accent mx-auto mb-4" />
              <h4 className="font-bold text-gray-900">Carton Forwarding</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Ready to Automate Your Fulfillment?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Let us handle the picking, packing, and shipping so you can focus on marketing and sales.
          </p>
          <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg inline-block">
            Start Fulfillment Today
          </Link>
        </div>
      </section>
    </div>
  );
}
