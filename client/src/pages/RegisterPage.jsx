import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  password: '',
};

function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();

  const onChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await register(form);
      success('Inscription reussie.');
      navigate('/');
    } catch (err) {
      const message = err.response?.data?.message || "Echec de l'inscription.";
      toastError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <h1>Créer un compte</h1>
      <form className="auth-form card" onSubmit={onSubmit}>
        <label>
          Nom complet
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={onChange}
            required
          />
        </label>
        <label>
          Téléphone
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={onChange}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
          />
        </label>
        <label>
          Mot de passe
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            required
          />
        </label>
        <button type="submit" className="button primary" disabled={isSubmitting}>
          {isSubmitting ? 'Inscription...' : "S'inscrire"}
        </button>
      </form>
      <p>
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
