import React from 'react'
import product from '../constant/image'
import ProductCard from './ProductCard'

export default function ProductList() {
  return (
    <div className='max-w-7xl mx-auto px-6 py-10'>
      <h2 className='text-3xl font-bold mb-8 text-yellow-400'>Feature Products</h2>
      <div className='
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-8
      '>
        {product.map((product)=>(
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    </div>
  )
}
