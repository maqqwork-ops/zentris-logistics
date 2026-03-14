/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Warehousing from './pages/Warehousing';
import OrderFulfillment from './pages/OrderFulfillment';
import FreightDistribution from './pages/FreightDistribution';
import About from './pages/About';
import ServiceArea from './pages/ServiceArea';
import Quote from './pages/Quote';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/warehousing" element={<Warehousing />} />
          <Route path="services/order-fulfillment" element={<OrderFulfillment />} />
          <Route path="services/freight-distribution" element={<FreightDistribution />} />
          <Route path="about" element={<About />} />
          <Route path="service-area" element={<ServiceArea />} />
          <Route path="quote" element={<Quote />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}
