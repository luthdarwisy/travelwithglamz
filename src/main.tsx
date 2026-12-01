import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from './context/AuthContext';
import { testConnection } from './lib/firebase';
import './index.css';

// Perform initial non-blocking Firestore connection test
testConnection();

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <App />
  </AuthProvider>
);
