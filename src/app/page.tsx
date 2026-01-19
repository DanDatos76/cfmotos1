 "use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  // La "e" debe llevar ": React.FormEvent" para que TypeScript no de error
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // evita recargar la página
    router.push("/inicio"); // redirige a /inicio
  };

  return (
    <main style={{ 
      display: 'flex', 
      height: '100vh', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: '#f4f7fb' 
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Bienvenido</h1>
        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          required 
          style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        
        <input 
          type="password" 
          placeholder="Contraseña" 
          required 
          style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
        />

        <button type="submit" style={{
          padding: '0.75rem',
          background: '#000',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Ingresar
        </button>
      </form>
    </main>
  );
}
