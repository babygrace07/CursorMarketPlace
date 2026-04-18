import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            CursorMarketPlace
          </Link>
          <nav className="nav">
            <NavLink to="/">Catalogue</NavLink>
            <NavLink to="/cart">Panier ({itemCount})</NavLink>
            {user && <NavLink to="/my-orders">Mes commandes</NavLink>}
            {user?.role === 'admin' && <NavLink to="/admin/products">Admin Produits</NavLink>}
            {user?.role === 'admin' && <NavLink to="/admin/orders">Admin Commandes</NavLink>}
          </nav>
          <div className="header-actions">
            {!user ? (
              <>
                <Link className="ghost-button" to="/login">
                  Connexion
                </Link>
                <Link className="primary-button" to="/register">
                  Inscription
                </Link>
              </>
            ) : (
              <>
                <span className="welcome">Bonjour {user.fullName.split(' ')[0]}</span>
                <button className="ghost-button" type="button" onClick={logout}>
                  Deconnexion
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="container app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
