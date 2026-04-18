import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import ToastViewport from './components/ToastViewport.jsx';
import './styles/app.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <App />
          <ToastViewport />
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  </StrictMode>,
);
