// Desc: Main entry point for the frontend
//To run this project use npm run dev
import { Routes, Route } from 'react-router-dom';
import './CSS/App.css';

import Profile from './pages/sample.jsx';
import ShowProducts from './pages/Product.jsx';
import HeroPage from './pages/Hero-page.jsx';
import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';
import SingleProducts from './pages/SingleProductPage.jsx';
import Cart from './pages/Cart.jsx';
import { createRoot } from 'react-dom/client';
import ReactDOM from 'react-dom/client';
import ViewCanvas from './components/Canvas.js';
import { Children } from 'react';


export default function App({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  

  return (
    <>
      <html>
        <body className='overflow-x-hidden'>
            <main className='main-content'>
              {children}
              <ViewCanvas />
              <Routes>
                <Route path="/" element={<HeroPage />} />
                <Route path="/sample" element={<Profile />} />
                <Route path="/showproducts" element={<ShowProducts />} />
                <Route path="/product/:product_id" element={<SingleProducts />} />
                <Route path="/SignUp" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </main>
        </body>
      </html>
      
      
    </>
  )
}


