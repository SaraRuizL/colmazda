import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

// Reusable Navbar and Footer components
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

export default function AboutPage() {
  return (
    <div className="bg-white">
      <Head>
        <title>Sobre Nosotros - Autopartes Express</title>
        <meta name="description" content="Conozca nuestra historia, misión, visión y el equipo detrás de Autopartes Express." />
      </Head>

      <Navbar />

      <main>
        {/* Header Section */}
        <div className="bg-gray-100 py-24">
          <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-gray-900">Sobre Autopartes Express</h1>
            <p className="mt-4 text-xl text-gray-600">Más que un negocio, una pasión por los automóviles.</p>
          </div>
        </div>

        {/* Detailed History Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Nuestra Trayectoria</h2>
            <div className="prose prose-lg text-gray-600 mx-auto">
              <p>
                Desde nuestros humildes comienzos en un pequeño garaje en 2005, hemos crecido hasta convertirnos en uno de los proveedores de repuestos más confiables de la región. La clave de nuestro éxito ha sido siempre la misma: un compromiso inquebrantable con la calidad y un servicio al cliente genuino.
              </p>
              <p>
                Entendemos que cada cliente, ya sea un taller profesional o un entusiasta del bricolaje, depende de nosotros para mantener sus vehículos en perfecto estado. Por eso, cada pieza de nuestro inventario es cuidadosamente seleccionada y probada para garantizar su rendimiento y durabilidad.
              </p>
            </div>
          </div>
        </section>

        {/* Mission and Vision Section */}
        <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Nuestra Misión</h3>
                        <p className="text-gray-600">
                        Ser el proveedor líder de repuestos automotrices, ofreciendo productos de alta calidad, precios competitivos y una asesoría experta que supere las expectativas de nuestros clientes, garantizando la seguridad y el óptimo funcionamiento de sus vehículos.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Nuestra Visión</h3>
                        <p className="text-gray-600">
                        Innovar constantemente en nuestro catálogo y servicios, expandiendo nuestra presencia a nivel nacional y siendo reconocidos como el estándar de excelencia y confianza en la industria de autopartes.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800">Conoce a Nuestro Equipo</h2>
              <p className="text-gray-600">Apasionados por los autos, dedicados a nuestros clientes.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Team Member Card */}
              <div className="text-center">
                <Image className="mx-auto h-32 w-32 rounded-full object-cover" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop" alt="Founder" width={128} height={128} />
                <h3 className="mt-4 text-xl font-bold text-gray-800">Juan Pérez</h3>
                <p className="text-gray-500">Fundador y Gerente General</p>
              </div>
              <div className="text-center">
                <Image className="mx-auto h-32 w-32 rounded-full object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" alt="Sales Manager" width={128} height={128} />
                <h3 className="mt-4 text-xl font-bold text-gray-800">María García</h3>
                <p className="text-gray-500">Jefa de Ventas</p>
              </div>
              <div className="text-center">
                <Image className="mx-auto h-32 w-32 rounded-full object-cover" src="https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=2071&auto=format&fit=crop" alt="Lead Mechanic" width={128} height={128} />
                <h3 className="mt-4 text-xl font-bold text-gray-800">Carlos Rodríguez</h3>
                <p className="text-gray-500">Asesor Técnico Principal</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
