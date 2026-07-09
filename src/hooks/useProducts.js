import { useState, useEffect } from 'react';
import { processProducts } from '../utils/processProducts';

/**
 * Hook to load and process the product catalog.
 * Fetches raw Shopify JSON and runs it through the sanitization pipeline.
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/baskets.json');
        if (!response.ok) throw new Error(`Failed to load products: ${response.status}`);
        
        const data = await response.json();
        const processed = processProducts(data.products);
        setProducts(processed);
      } catch (err) {
        console.error('Error loading products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    
    loadProducts();
  }, []);

  return { products, loading, error };
}
