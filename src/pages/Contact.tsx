import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-neutral min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contact Zentris Logistics</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get in touch with our team to discuss your warehousing and fulfillment needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-xl p-10">
            <h2 className="text-2xl font-bold text-primary mb-8">Get In Touch</h2>
            
            <div className="space-y-8"> 
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Phone</h3>
                  <a href="tel:847-650-6404" className="text-xl text-accent hover:text-orange-600 font-medium transition-colors">
                    847-650-6404
                  </a>
                  <p className="text-gray-500 mt-1">Call us directly for immediate assistance.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Email</h3>
                  <a href="mailto:quotes@zentrislogistics.com" className="text-lg text-primary hover:text-accent font-medium transition-colors">
                    quotes@zentrislogistics.com
                  </a>
                  <p className="text-gray-500 mt-1">Send us an email and we'll reply within 24 hours.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Location</h3>
                  <p className="text-lg text-gray-800 font-medium">
                    Elgin, Illinois
                  </p>
                  <p className="text-gray-500 mt-1">Midwest Distribution Hub</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Office Hours</h3>
                  <p className="text-gray-800">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-gray-800">Saturday: 9:00 AM - 1:00 PM</p>
                  <p className="text-gray-500 mt-1">Fulfillment operations run 24/7.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-100">
              <a href="tel:847-650-6404" className="w-full flex items-center justify-center bg-primary hover:bg-blue-900 text-white font-bold py-4 px-6 rounded-md transition-colors shadow-md text-lg">
                <Phone className="w-5 h-5 mr-3" />
                Call Now
              </a>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-10">
              <h2 className="text-2xl font-bold text-primary mb-6">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" id="contact-name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                    <input type="text" id="contact-company" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" id="contact-email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="tel" id="contact-phone" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea id="contact-message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"></textarea>
                </div>
                
                <button type="button" className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-md transition-colors shadow-md text-lg">
                  Send Message
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-64 relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d94814.77708518974!2d-88.3582121769866!3d42.03726053424151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880f0e7d581c81e5%3A0x67137f68749a0d16!2sElgin%2C%20IL!5e0!3m2!1sen!2sus!4v1709664000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Zentris Logistics Location in Elgin, IL"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
