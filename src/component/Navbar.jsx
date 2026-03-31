import React from 'react'
import {FaShoppingCart} from 'react-icons/fa'
import { useCart } from '../Context/CartContext'
export default function Navbar() {
  const{ cart } = useCart();

  return (
    <div className='sticky top-0 z-50 backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-lg'>
      <div className='max-w-7xl mx-auto flex justify-between items- center px-6 py-4'>
        <h1 className='text-2xl font-bold tracking-wide-write'>MyShop</h1>
    

      <div className='hidden md:flex gap-8 text-gray-200 font medium'>
        <span className='hover:text-yellow-400 cursor-pointer-transition text-black'>Shipping</span>
        <span className='hover:text-yellow-400 cursor-pointer-transition text-black'>Basket</span>
        <span className='hover:text-yellow-400 cursor-pointer-transition text-black'>No Registration</span>
      </div>
      <div className='relative cursor-pointer'>
        <FaShoppingCart size={24}/>
        <span className='absolute -top-2 -right-2 bg-yellow-400 text-black text-xs px-2 py-0.5 rounded-full'>
          {cart.length}
        </span>
      </div>
    </div>
      </div>
  )
}
