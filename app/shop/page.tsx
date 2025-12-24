import React from 'react';

export default function shopPage() {
  async function fetchProducts() {
    const res=await fetch('https://fakestoreapi.com/products');
    const data=await res.json();
    return data;

  }
  return (
    <div className="m-8">
      <h1 className="text-3xl font-bold mb-2">Shop</h1>
      <p className="text-gray-600 mb-6">Discover great products curated for you.</p>

      {fetchProducts().then((data: any[]) => (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col"
        >
          <div className="h-40 flex items-center justify-center mb-3">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full object-contain"
          />
          </div>
          <h3 className="font-semibold text-sm mb-1 line-clamp-2">{product.title}</h3>
          <p className="text-xs text-gray-500 mb-3 line-clamp-3">{product.description}</p>
          <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold">${product.price}</span>
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
           click her 
          </button>
          </div>
        </div>
        ))}
      </div>
      ))}
    </div>
  );
}