'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductForm from './ProductForm';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://fakestoreapi.com/products?limit=8');
      const data = await res.json();
      setProducts(data);
      setError('');
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (product: Omit<Product, 'id'>) => {
    try {
      const res = await fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        body: JSON.stringify(product),
        headers: { 'Content-Type': 'application/json' }
      });
      const newProduct = await res.json();
      setProducts([{ ...product, id: newProduct.id }, ...products]);
      setShowForm(false);
    } catch (err) {
      setError('Failed to create product');
    }
  };

  const handleUpdate = async (product: Product) => {
    try {
      await fetch(`https://fakestoreapi.com/products/${product.id}`, {
        method: 'PUT',
        body: JSON.stringify(product),
        headers: { 'Content-Type': 'application/json' }
      });
      setProducts(products.map(p => p.id === product.id ? product : p));
      setEditingProduct(null);
      setShowForm(false);
    } catch (err) {
      setError('Failed to update product');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'DELETE'
      });
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error}</p>
        <button 
          onClick={fetchProducts}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => {
          setEditingProduct(null);
          setShowForm(!showForm);
        }}
        className="mb-6 px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        {showForm ? 'Cancel' : 'Add Product'}
      </button>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {products.length === 0 ? (
        <p className="text-center text-gray-600 py-12">No products found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
