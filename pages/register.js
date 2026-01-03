import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

// Reusable Navbar and Footer
const Navbar = () => (
    <nav className="bg-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-white font-bold text-xl">Autopartes Express</Link>
          </div>
        </div>
      </div>
    </nav>
);
const Footer = () => (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {new Date().getFullYear()} Autopartes Express. Todos los derechos reservados.</p>
      </div>
    </footer>
);

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        userType: 'client',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const router = useRouter();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            setSuccess('Registro exitoso. Serás redirigido al inicio de sesión.');
            setTimeout(() => router.push('/login'), 2000);

        } catch (err) {
            setError(err.message);
        }
    };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Head>
        <title>Registro de Usuario - Autopartes Express</title>
      </Head>

      <Navbar />

      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Crea tu cuenta
            </h2>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" placeholder="Nombre completo" />
              </div>
              <div>
                <input id="email-address" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" placeholder="Correo electrónico" />
              </div>
              <div>
                <input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" placeholder="Teléfono" />
              </div>
              <div>
                <input id="password" name="password" type="password" autoComplete="current-password" required value={formData.password} onChange={handleChange} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" placeholder="Contraseña" />
              </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="text-sm">
                    <span className="font-medium text-gray-900">Tipo de usuario:</span>
                </div>
                <div className="flex items-center">
                    <input id="client" name="userType" type="radio" value="client" checked={formData.userType === 'client'} onChange={handleChange} className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300" />
                    <label htmlFor="client" className="ml-2 block text-sm text-gray-900">Cliente</label>
                </div>
                <div className="flex items-center">
                    <input id="taller" name="userType" type="radio" value="taller" checked={formData.userType === 'taller'} onChange={handleChange} className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300" />
                    <label htmlFor="taller" className="ml-2 block text-sm text-gray-900">Taller/Mecánico</label>
                </div>
            </div>


            <div>
              <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Registrarse
              </button>
            </div>
            {error && <p className="text-red-500 text-xs text-center">{error}</p>}
            {success && <p className="text-green-500 text-xs text-center">{success}</p>}
          </form>
          <div className="text-sm text-center">
            <Link href="/login" className="font-medium text-red-600 hover:text-red-500">
                ¿Ya tienes una cuenta? Inicia sesión
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
