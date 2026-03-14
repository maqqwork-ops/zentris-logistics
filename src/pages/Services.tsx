import { Link } from 'react-router-dom';
import { Package, CheckCircle, Truck, ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Comprehensive 3PL Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From secure warehousing to rapid order fulfillment and nationwide distribution, we offer end-to-end logistics solutions to help your business scale.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            
            {/* Warehousing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Warehousing</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Secure, scalable storage solutions for growing businesses. Our Elgin facility offers flexible pallet and rack storage options, managed by an advanced inventory system.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Pallet & rack storage</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Real-time inventory management</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Climate controlled options</span></li>
                </ul>
                <Link to="/services/warehousing" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                  Learn more about Warehousing <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
              <div className="order-1 lg:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Warehousing" 
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Order Fulfillment */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Order Fulfillment" 
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Order Fulfillment</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  End-to-end ecommerce fulfillment for Shopify, Amazon, and DTC brands. We handle the picking, packing, and shipping with 99.8% accuracy.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Pick and pack & same day shipping</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Returns processing</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Amazon FBA prep & Shopify integration</span></li>
                </ul>
                <Link to="/services/order-fulfillment" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                  Learn more about Fulfillment <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Freight & Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                  <Truck className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Freight & Distribution</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Leverage our Midwest distribution network to reach major markets within 1-2 days. We coordinate LTL shipping and cross-docking to optimize your supply chain.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">LTL shipping coordination</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Cross docking services</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Regional delivery network</span></li>
                </ul>
                <Link to="/services/freight-distribution" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                  Learn more about Distribution <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
              <div className="order-1 lg:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Freight & Distribution" 
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-neutral text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Contact our team to discuss which services best fit your business needs.
          </p>
          <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg inline-block">
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
