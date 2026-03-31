import React from 'react'
import Header from './component/header'
import './App.css'
import Navbar from './component/Navbar'
import ProductList from './component/ProductList'
import Cart from './component/Cart'
export default function App() {
  return (
    <div>
  <Header/>
  <Navbar/>
  <div className='p-10 text-center'>
    <h1 className='text-4xl font-bold text-yellow-400'>Welcome to my shop</h1>
  </div>
  <Cart/>
  <ProductList/>
  
    </div>
  )
}
