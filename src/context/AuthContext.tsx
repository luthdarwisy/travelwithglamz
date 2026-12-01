import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, AUTHORIZED_ADMIN_EMAIL } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  isAuthorizedEmail: boolean;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  isAuthorizedEmail: false,
  loading: true,
  signInWithGoogle: async () => {},
  signOutUser: async () => {},
  error: null,
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthorizedEmail, setIsAuthorizedEmail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setError(null);

      if (!currentUser) {
        setIsAdmin(false);
        setIsAuthorizedEmail(false);
        setLoading(false);
        return;
      }

      const email = currentUser.email?.toLowerCase();
      const isMasterAdmin = Boolean(
        AUTHORIZED_ADMIN_EMAIL && email && email === AUTHORIZED_ADMIN_EMAIL
      );
      setIsAuthorizedEmail(isMasterAdmin);

      try {
        const adminDocRef = doc(db, 'admins', currentUser.uid);
        const adminDoc = await getDoc(adminDocRef);

        if (adminDoc.exists() && adminDoc.data().role === 'admin') {
          setIsAdmin(true);
        } else if (isMasterAdmin && currentUser.emailVerified) {
          // Self-register initial master administrator into /admins/{uid}
          try {
            await setDoc(adminDocRef, {
              email: currentUser.email,
              role: 'admin',
              displayName: currentUser.displayName || 'Authorized Admin',
              createdAt: serverTimestamp(),
            });
            setIsAdmin(true);
          } catch (writeErr) {
            console.warn('Could not auto-write admin doc; will rely on rule evaluation:', writeErr);
            // Master admin email is still authorized in rules
            setIsAdmin(true);
          }
        } else {
          setIsAdmin(false);
        }
      } catch (err) {
        console.warn('Admin record check:', err);
        // Fallback to email match if rule permits
        setIsAdmin(isMasterAdmin);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      setError(null);
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error('Google sign-in error:', err);
      setError(err?.message || 'Failed to sign in with Google');
    }
  };

  const signOutUser = async () => {
    try {
      await signOut(auth);
      setIsAdmin(false);
      setIsAuthorizedEmail(false);
    } catch (err: any) {
      console.error('Sign out error:', err);
      setError(err?.message || 'Failed to sign out');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        isAuthorizedEmail,
        loading,
        signInWithGoogle,
        signOutUser,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
