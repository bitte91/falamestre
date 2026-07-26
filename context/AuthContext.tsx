'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Provider as AppProviderType, ProfessionCategory, UserRole } from '@/types/database';
import { initialUser, initialProvider } from '@/lib/initialData';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  provider: AppProviderType | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, pass: string, profession: ProfessionCategory, role?: UserRole) => Promise<boolean>;
  loginDemoUser: () => void;
  logout: () => void;
  updateProviderProfile: (data: Partial<AppProviderType>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [provider, setProvider] = useState<AppProviderType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser && db) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
              setUser(userDoc.data() as User);

              const providerDoc = await getDoc(doc(db, 'providers', firebaseUser.uid));
              if (providerDoc.exists()) {
                setProvider(providerDoc.data() as AppProviderType);
              } else {
                setProvider(null);
              }
            } else {
              setUser(null);
              setProvider(null);
            }
          } catch (error) {
            console.error("Error fetching user data:", error);
            setUser(null);
            setProvider(null);
          }
        } else {
          // Check localStorage as fallback if logged out or auth not ready
          checkLocalStorage();
        }
        setIsLoading(false);
      });
      return () => unsubscribe();
    } else {
      checkLocalStorage();
      setIsLoading(false);
    }
  }, []);

  const checkLocalStorage = () => {
    const savedUser = localStorage.getItem('falamestre_user');
    const savedProvider = localStorage.getItem('falamestre_provider');

    if (savedUser && savedProvider) {
      try {
        setUser(JSON.parse(savedUser));
        setProvider(JSON.parse(savedProvider));
      } catch {
        setUser(null);
        setProvider(null);
      }
    } else {
      setUser(null);
      setProvider(null);
    }
  };

  const login = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);

    if (isFirebaseConfigured && auth && db) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, pass);
        const uid = userCredential.user.uid;

        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
          const fetchedUser = userDoc.data() as User;
          setUser(fetchedUser);

          const providerDoc = await getDoc(doc(db, 'providers', uid));
          if (providerDoc.exists()) {
            const fetchedProvider = providerDoc.data() as AppProviderType;
            setProvider(fetchedProvider);
          }
          setIsLoading(false);
          return true;
        } else {
           setIsLoading(false);
           return false;
        }
      } catch (error) {
        console.error("Login error:", error);
        setIsLoading(false);
        return false;
      }
    } else {
      // Simulated login logic
      const loggedUser: User = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        email,
        phone: '(11) 98888-7777',
        role: 'Prestador',
        createdAt: new Date().toISOString(),
      };

      const loggedProvider: AppProviderType = {
        id: `prov_${Date.now()}`,
        userId: loggedUser.id,
        profession: 'Eletricista',
        city: 'São Paulo - SP',
        whatsapp: '11988887777',
      };

      setUser(loggedUser);
      setProvider(loggedProvider);
      localStorage.setItem('falamestre_user', JSON.stringify(loggedUser));
      localStorage.setItem('falamestre_provider', JSON.stringify(loggedProvider));
      setIsLoading(false);
      return true;
    }
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    pass: string,
    profession: ProfessionCategory,
    role: UserRole = 'Prestador'
  ): Promise<boolean> => {
    setIsLoading(true);

    if (isFirebaseConfigured && auth && db) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
        const uid = userCredential.user.uid;

        const newUser: User = {
          id: uid,
          name,
          email,
          phone,
          role,
          createdAt: new Date().toISOString(),
        };

        const newProvider: AppProviderType = {
          id: `prov_${uid}`,
          userId: newUser.id,
          profession,
          city: 'São Paulo - SP', // Could ask during registration
          whatsapp: phone.replace(/\D/g, ''),
        };

        await setDoc(doc(db, 'users', uid), newUser);
        await setDoc(doc(db, 'providers', uid), newProvider);

        setUser(newUser);
        setProvider(newProvider);
        setIsLoading(false);
        return true;
      } catch (error) {
        console.error("Register error:", error);
        setIsLoading(false);
        return false;
      }
    } else {
      const newUser: User = {
        id: `usr_${Date.now()}`,
        name,
        email,
        phone,
        role,
        createdAt: new Date().toISOString(),
      };

      const newProvider: AppProviderType = {
        id: `prov_${Date.now()}`,
        userId: newUser.id,
        profession,
        city: 'São Paulo - SP',
        whatsapp: phone.replace(/\D/g, ''),
      };

      setUser(newUser);
      setProvider(newProvider);
      localStorage.setItem('falamestre_user', JSON.stringify(newUser));
      localStorage.setItem('falamestre_provider', JSON.stringify(newProvider));
      setIsLoading(false);
      return true;
    }
  };

  const loginDemoUser = () => {
    setUser(initialUser);
    setProvider(initialProvider);
    localStorage.setItem('falamestre_user', JSON.stringify(initialUser));
    localStorage.setItem('falamestre_provider', JSON.stringify(initialProvider));
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      try {
        await firebaseSignOut(auth);
      } catch (error) {
        console.error("Logout error:", error);
      }
    }

    setUser(null);
    setProvider(null);
    localStorage.removeItem('falamestre_user');
    localStorage.removeItem('falamestre_provider');
  };

  const updateProviderProfile = async (data: Partial<AppProviderType>) => {
    if (!provider) return;
    const updated = { ...provider, ...data };

    if (isFirebaseConfigured && auth && db && user) {
      try {
         await updateDoc(doc(db, 'providers', user.id), data);
         setProvider(updated);
      } catch (error) {
         console.error("Update profile error:", error);
      }
    } else {
      setProvider(updated);
      localStorage.setItem('falamestre_provider', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        provider,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        loginDemoUser,
        logout,
        updateProviderProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
