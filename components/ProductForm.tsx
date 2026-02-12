'use client';

import { useState, useEffect } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
}

interface ProductFormProps {
  product: Product | null;
  onSubmit: (product: any) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    image: '',
    description: ''
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        price: product.price.toString(),
        image: product.image,
        description: product.description
      });
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      ...(product && { id: product.id })
    };
    onSubmit(productData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold mb-4">{product ? 'Edit' : 'Add'} Product</h2>
      
      <input
        type="text"
        placeholder="Product Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded mb-4 text-gray-900 bg-white focus:border-blue-500 focus:outline-none"
        required
      />
      
      <input
        type="number"
        step="0.01"
        placeholder="Price"
        value={formData.price}
        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded mb-4 text-gray-900 bg-white focus:border-blue-500 focus:outline-none"
        required
      />
      
      <input
        type="url"
        placeholder="Image URL"
        value={formData.image}
        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded mb-4 text-gray-900 bg-white focus:border-blue-500 focus:outline-none"
        required
      />
      
      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        className="w-full p-2 border border-gray-300 rounded mb-4 h-24 text-gray-900 bg-white focus:border-blue-500 focus:outline-none"
        required
      />
      
      <div className="flex gap-2">
        <button type="submit" className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          {product ? 'Update' : 'Create'}
        </button>
        <button type="button" onClick={onCancel} className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400">
          Cancel
        </button>
      </div>
    </form>
  );
}
