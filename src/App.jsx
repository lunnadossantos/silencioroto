import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import Events from './pages/Events';
import Faq from './pages/Faq';
import Tickets from './pages/Tickets';
import Us from './pages/Us';
import Pay from './pages/Pay';
import Article from './pages/Article';
import Error404 from './pages/Error404';
import ScrollToTop from './components/router/ScrollToTop';



const App = () => (
  <BrowserRouter>
  <ScrollToTop/>
    <Header />
    <main className="pt-14">
      <Routes>
        <Route index element={<Home />} />
        <Route path="/programa-oficial" element={<Category />} />
        <Route path="/actividades" element={<Events />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/entradas" element={<Tickets />} />
        <Route path="/sobre-nosotros" element={<Us />} />
        <Route path="/pago" element={<Pay />} />
        <Route path="/peliculas/:slug" element={<Article />} />
        <Route path="/404" element={<Error404 />} />
        <Route path="*" element={<Navigate to="/404" replace />} />

      </Routes>
    </main>
    <Footer />
  </BrowserRouter>
);

export default App