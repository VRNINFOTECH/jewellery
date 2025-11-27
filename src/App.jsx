import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/navabar/Navbar';
import Home from './pages/Home';
import Login from './components/auth/Login';
import NewArrivals from "./pages/newarrivals";
import BestSellers from "./pages/bestseller";
import FineSilver from "./pages/FineSilver";
import Wishlist from "./pages/wishlist";
import Cart from './pages/cart'
import CollectionsPage from "./pages/Collections";
import KT from './pages/9KTfine'
import DemiFineJewellery from "./pages/demifine";
import View from "./pages/View";

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />   {/* Navbar always visible */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/newarrivals" element={<NewArrivals />} />
        <Route path="/bestseller" element={<BestSellers />} />
        <Route path="/finesilver" element={<FineSilver/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/collections" element={<CollectionsPage/>} />
        <Route path="/collections/9kt-fine-gold" element={<KT/>} />
        <Route path="/collections/demi-fine" element={<DemiFineJewellery/>} />
        <Route path="/product/:id" element={<View />} />

        
        
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
