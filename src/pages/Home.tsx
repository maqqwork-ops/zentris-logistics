import { Link } from 'react-router-dom';
import { CheckCircle, Truck, Package, BarChart3, MapPin, Star, ShieldCheck, Clock, Phone } from 'lucide-react';

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "LogisticsService",
    "name": "Zentris Logistics",
    "image": "https://images.unsplash.com/photo-1565891741441-64926e441838?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "@id": "",
    "url": "https://zentrislogistics.com",
    "telephone": "847-650-6404",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Elgin",
      "addressRegion": "IL",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 42.0372605,
      "longitude": -88.3582121
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "sameAs": []
  };

  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
      {/* Hero Section */}
      <section className="relative bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Warehouse interior with inventory racks" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent opacity-90"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Reliable 3PL Warehousing & Fulfillment in Elgin, Illinois
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">
              Helping ecommerce brands, manufacturers, and distributors scale with fast, accurate logistics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Request a Quote
              </Link>
              <a href="tel:847-650-6404" className="bg-white text-primary hover:bg-gray-50 px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                Call 847-650-6404
              </a>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium text-gray-100">99% Order Accuracy</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium text-gray-100">Midwest Distribution Hub</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-6 h-6 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium text-gray-100">Same Day Fulfillment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Comprehensive Logistics Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end 3PL services designed to solve inventory management, slow shipping, and high fulfillment costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Warehousing */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Pallet storage in warehouse" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Warehousing</h3>
                <p className="text-gray-600 mb-6">Secure, scalable storage solutions for growing businesses.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Pallet & rack storage</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Inventory management</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Climate controlled options</span></li>
                </ul>
                <Link to="/services/warehousing" className="text-primary font-bold hover:text-accent flex items-center transition-colors">
                  Get Warehousing Quote <span className="ml-2">→</span>
                </Link>
              </div>
            </div>

            {/* Order Fulfillment */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border-b-4 border-accent">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Order fulfillment process" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Order Fulfillment</h3>
                <p className="text-gray-600 mb-6">End-to-end ecommerce fulfillment for Shopify, Amazon, and DTC brands.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Pick and pack</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Same day shipping</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Amazon FBA prep</span></li>
                </ul>
                <Link to="/services/order-fulfillment" className="text-primary font-bold hover:text-accent flex items-center transition-colors">
                  Start Fulfillment <span className="ml-2">→</span>
                </Link>
              </div>
            </div>

            {/* Freight & Distribution */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Freight trucks at distribution center" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Freight & Distribution</h3>
                <p className="text-gray-600 mb-6">Midwest distribution network reaching major markets in 1-2 days.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">LTL shipping</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Freight coordination</span></li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" /><span className="text-gray-700">Cross docking</span></li>
                </ul>
                <Link to="/services/freight-distribution" className="text-primary font-bold hover:text-accent flex items-center transition-colors">
                  Request Freight Quote <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Why Choose Zentris Logistics</h2>
              <p className="text-lg text-gray-600 mb-10">
                We partner with ecommerce companies, manufacturers, and distributors to eliminate warehouse space limitations and scale logistics operations efficiently.
              </p>
              
              <div className="space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Strategic Location</h4>
                    <p className="text-gray-600">Elgin Illinois distribution hub near Chicago, the I-90 corridor, and O'Hare airport.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center border border-orange-100">
                      <Truck className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Fast Midwest Shipping</h4>
                    <p className="text-gray-600">Reach major Midwest markets within 1-2 days, reducing transit times and shipping costs.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100">
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Inventory Visibility</h4>
                    <p className="text-gray-600">Real-time tracking and reporting through our advanced inventory management system.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1565891741441-64926e441838?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Zentris Logistics Warehouse Facility" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Trust Badge Floating */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4">
                <ShieldCheck className="w-12 h-12 text-accent" />
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Certified</p>
                  <p className="text-lg font-bold text-primary">Secure Logistics Partner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Growing Brands</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              See how we've helped businesses scale their operations and reduce logistics overhead.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Testimonial */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <div className="flex text-accent mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-xl italic mb-6 leading-relaxed">
                "Zentris Logistics helped us cut shipping costs and scale our ecommerce operations seamlessly. Their Midwest location is a game-changer for our delivery times."
              </p>
              <div>
                <p className="font-bold text-lg">Sarah Jenkins</p>
                <p className="text-gray-300">Operations Director, DTC Brand</p>
              </div>
            </div>
            
            {/* Case Study */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <div className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">Case Study</div>
              <h3 className="text-2xl font-bold mb-4">Shopify Brand Scaled from 500 → 10,000 Orders/Month</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                A growing apparel brand was struggling with in-house fulfillment. By integrating with our API, they achieved 99.8% accuracy and same-day shipping, allowing them to focus on marketing and 20x their volume.
              </p>
              <Link to="/about" className="text-accent font-bold hover:text-white transition-colors flex items-center">
                Read Full Story <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
          
          {/* Logos */}
          <div className="border-t border-white/20 pt-12">
            <p className="text-center text-sm text-gray-400 uppercase tracking-widest mb-8 font-semibold">Integrations & Partners</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopify_logo_2018.svg/1200px-Shopify_logo_2018.svg.png" alt="Shopify" className="h-8 md:h-10 object-contain filter brightness-0 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png" alt="Amazon" className="h-8 md:h-10 object-contain filter brightness-0 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/FedEx_Express.svg/1200px-FedEx_Express.svg.png" alt="FedEx" className="h-6 md:h-8 object-contain filter brightness-0 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/UPS_logo.svg/1200px-UPS_logo.svg.png" alt="UPS" className="h-8 md:h-10 object-contain filter brightness-0 invert" />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Capture Section */}
      <section className="py-20 bg-neutral relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-accent rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary rounded-full opacity-10 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div className="md:col-span-2 bg-primary p-10 text-white flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Get a 3PL Quote in 24 Hours</h2>
                  <p className="text-gray-300 mb-8">
                    Fill out the form and our logistics experts will provide a customized pricing plan for your specific needs.
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-accent mr-3" />
                    <span>847-650-6404</span>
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
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                      <input type="text" id="company" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="Acme Corp" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input type="tel" id="phone" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="(555) 123-4567" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="volume" className="block text-sm font-medium text-gray-700 mb-1">Monthly Order Volume</label>
                      <select id="volume" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary">
                        <option>Less than 500</option>
                        <option>500 - 2,500</option>
                        <option>2,500 - 10,000</option>
                        <option>10,000+</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pallets" className="block text-sm font-medium text-gray-700 mb-1">Pallets Stored</label>
                      <select id="pallets" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary">
                        <option>1 - 50</option>
                        <option>51 - 250</option>
                        <option>251 - 1,000</option>
                        <option>1,000+</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Additional Details</label>
                    <textarea id="message" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="Tell us about your specific logistics needs..."></textarea>
                  </div>
                  
                  <button type="button" className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-md transition-colors shadow-md text-lg">
                    Get My Logistics Quote
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
