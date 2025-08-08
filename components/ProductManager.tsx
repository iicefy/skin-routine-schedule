"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import { PlusCircle, Trash2 } from "lucide-react";

interface Product {
  id: number;
  name: string;
  type: string;
}

interface ProductManagerProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const ProductManager: React.FC<ProductManagerProps> = ({ products, setProducts }) => {
  const [newProductName, setNewProductName] = useState("");
  const [newProductType, setNewProductType] = useState("Cleanser");

  const addProduct = () => {
    if (newProductName.trim() === "") return;
    const newProduct = {
      id: Date.now(), // Simple unique ID
      name: newProductName.trim(),
      type: newProductType,
    };
    setProducts([...products, newProduct]);
    setNewProductName(""); // Reset input field
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="font-bold text-2xl mb-4 text-gray-800">
        Manage Your Products
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
        <input
          type="text"
          placeholder="Product Name (e.g., CeraVe)"
          value={newProductName}
          onChange={(e) => setNewProductName(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
        />
        <select
          value={newProductType}
          onChange={(e) => setNewProductType(e.target.value)}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
        >
          <option>Cleanser</option>
          <option>Essence</option>
          <option>Serum</option>
          <option>Moisturizer</option>
          <option>Sunscreen</option>
          <option>Retinol</option>
          <option>Mask</option>
          <option>Other</option>
        </select>
        <button
          onClick={addProduct}
          className="flex items-center justify-center p-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition shadow"
        >
          <PlusCircle className="mr-2" /> Add Product
        </button>
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-gray-500">{p.type}</p>
            </div>
            <button
              onClick={() => deleteProduct(p.id)}
              className="p-2 text-red-500 hover:bg-red-100 rounded-full transition"
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

ProductManager.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })
  ).isRequired,
  setProducts: PropTypes.func.isRequired,
};

export default ProductManager;
