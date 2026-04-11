// app/StoreProvider.jsx (JavaScript)
'use client';
import { useRef } from 'react';
import { Provider } from 'react-redux';
import { apnaStore } from '../lib/store';  // ← AppStore import nahi hoga (kyunki JS mein types nahi)

export default function StoreProvider({ children }) {  // ← type annotation nahi
  const storeRef = useRef(null);  // ← <AppStore> nahi likhenge
  
  if (!storeRef.current) {
    storeRef.current = apnaStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}