import { useEffect, useMemo, useState } from 'react';
import { http } from '../api/http.js';
import ProductCard from '../components/ProductCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import { CATEGORIES } from '../utils/constants.js';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await http.get('/products', {
          params: {
            category: category || undefined,
            search: search || undefined,
          },
        });
        setProducts(data.data ?? []);
      } catch {
        setError('Impossible de charger les produits pour le moment.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, search]);

  const content = useMemo(() => {
    if (loading) {
      return (
        <div className="product-grid">
          {Array.from({ length: 6 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      );
    }

    if (error) {
      return <p className="error-message">{error}</p>;
    }

    if (!products.length) {
      return <p className="empty-state">Aucun produit trouvé.</p>;
    }

    return (
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    );
  }, [loading, error, products]);

  return (
    <section className="page">
      <header className="page-header">
        <h1>Marketplace Cameroun</h1>
        <p>Des prix en FCFA, livraison rapide à Douala, Yaoundé et partout au Cameroun.</p>
      </header>

      <div className="filters">
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map((entry) => (
            <option key={entry.value} value={entry.value}>
              {entry.label}
            </option>
          ))}
        </select>
        <input
          type="search"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {content}
    </section>
  );
};

export default HomePage;
