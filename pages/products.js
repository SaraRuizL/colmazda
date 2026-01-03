import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';

// Reusable Navbar and Footer components (can be moved to a layout component later)
const NavLink = ({ href, children }) => (
    <Link href={href} className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium">
      {children}
    </Link>
);

const Navbar = () => (
    <nav className="bg-gray-800 shadow-lg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        <div className="flex-shrink-0">
            <span className="text-white font-bold text-xl">Autopartes Express</span>
        </div>
        <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
            <NavLink href="/">Inicio</NavLink>
            <NavLink href="/products">Productos</NavLink>
            <NavLink href="/about">Sobre Nosotros</NavLink>
            <NavLink href="/contact">Contacto</NavLink>
            </div>
        </div>
        <div className="hidden md:block">
            <Link href="/login" className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700">Iniciar Sesión</Link>
        </div>
        </div>
    </div>
    </nav>
);

const Footer = () => (
    <footer className="bg-gray-800 text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Autopartes Express. Todos los derechos reservados.</p>
        </div>
    </div>
    </footer>
);


const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <Image className="w-full h-48 object-cover" src={product.image || 'https://via.placeholder.com/300'} alt={product.name} width={300} height={192} />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2">Código: {product.code}</p>
        <p className="text-sm text-gray-600 mb-2">Compatibilidad: {product.compatibility}</p>
        <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
          product.status === 'disponible' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
        }`}>
          {product.status}
        </span>
        <div className="mt-4">
          <button className="w-full bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700">
            Solicitar Información
          </button>
        </div>
      </div>
    </div>
);


export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({
      q: '',
      vehicleBrand: '',
      vehicleModel: '',
      vehicleYear: '',
      category: '',
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
          setIsLoading(true);
          const query = new URLSearchParams(filters).toString();
          try {
            const res = await fetch(`/api/products?${query}`);
            const data = await res.json();
            setProducts(data);
          } catch (error) {
            console.error("Failed to fetch products:", error);
            setProducts([]); // Reset products on error
          } finally {
            setIsLoading(false);
          }
        };

        fetchProducts();
      }, [filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        // For this simple case, we refetch on every change.
        // For a better UX, you might want a dedicated "Apply" button and handle state differently.
        setFilters(prev => ({ ...prev, [name]: value }));
    };

  return (
    <div className="bg-gray-50">
      <Head>
        <title>Catálogo de Productos - Autopartes Express</title>
        <meta name="description" content="Explore nuestro completo catálogo de repuestos para automóviles." />
      </Head>

      <Navbar />

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900">Nuestro Catálogo</h1>
            <p className="mt-4 text-lg text-gray-600">Encuentra el repuesto que necesitas utilizando nuestros filtros.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold mb-4">Filtros</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  name="q"
                  placeholder="Buscar por nombre, código..."
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
                <select name="vehicleBrand" onChange={handleFilterChange} className="w-full px-4 py-2 border border-gray-300 rounded-md">
                  <option value="">Marca del Vehículo</option>
                  <option value="Chevrolet">Chevrolet</option>
                  <option value="Mazda">Mazda</option>
                  <option value="Renault">Renault</option>
                  <option value="Toyota">Toyota</option>
                </select>
                <input
                    type="text"
                    name="vehicleModel"
                    placeholder="Modelo del vehículo"
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
                <input
                    type="number"
                    name="vehicleYear"
                    placeholder="Año"
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
                <select name="category" onChange={handleFilterChange} className="w-full px-4 py-2 border border-gray-300 rounded-md">
                    <option value="">Tipo de Repuesto</option>
                    <option value="Motor">Motor</option>
                    <option value="Frenos">Frenos</option>
                    <option value="Suspensión">Suspensión</option>
                    <option value="Eléctrico">Eléctrico</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <section className="lg:col-span-3">
            {isLoading ? (
                <div className="text-center">Cargando productos...</div>
            ) : products.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
                </div>
            ) : (
                <div className="text-center bg-white p-8 rounded-lg shadow-md">No se encontraron productos con los filtros seleccionados.</div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
