import './App.css';
import CartDrawer from './component/CartDrawer';
import Footer from './component/Footer';
import MainPage from './component/MainPage';
import Navbar from './component/Navbar';
import OfferBanner from './component/OfferBanner';
import ProductGrid from './component/ProductGrid';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div id="top">
        <Navbar />
        <main>
          <MainPage />
          <OfferBanner />
          <div id="catalog">
            <ProductGrid />
          </div>
        </main>
        <div id="footer">
          <Footer />
        </div>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
