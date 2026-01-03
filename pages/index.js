import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

// Helper component for navigation links
const NavLink = ({ href, children }) => (
  <Link href={href} className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium">
    {children}
  </Link>
);

// Helper component for value cards
const ValueCard = ({ icon, title, children }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 text-center">
    <div className="text-4xl text-red-600 mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{children}</p>
  </div>
);

// Helper component for brand logos
const BrandLogo = ({ src, alt }) => (
  <div className="flex justify-center items-center p-4">
    <Image src={src} alt={alt} width={128} height={64} style={{ objectFit: 'contain' }} />
  </div>
);

export default function Home() {
  return (
    <div className="bg-gray-100">
      <Head>
        <title>Repuestos Automotrices - Suplidores Confiables</title>
        <meta name="description" content="Encuentra repuestos de calidad para tu vehículo. Asesoría, variedad y experiencia a tu servicio." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navbar */}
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

      <main>
        {/* Hero Section */}
        <section className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1553775282-20af807797a2?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white p-8">
              <h1 className="text-5xl font-extrabold mb-4">Los Mejores Repuestos Para Tu Vehículo</h1>
              <p className="text-xl mb-8">Calidad, confianza y la mejor asesoría a tu alcance.</p>
              <div>
                <Link href="/products" className="bg-red-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition duration-300 mr-4">Ver Productos</Link>
                <Link href="/contact" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-black transition duration-300">Contáctanos</Link>
              </div>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Nuestra Historia</h2>
            <p className="max-w-3xl mx-auto text-gray-600">
              Fundada en 2005, Autopartes Express nació de la pasión por los automóviles y el deseo de ofrecer un servicio confiable y honesto. Con más de 15 años de experiencia, nos hemos consolidado como líderes en el mercado de repuestos, brindando soluciones a miles de clientes y talleres.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800">¿Por Qué Elegirnos?</h2>
              <p className="text-gray-600">Nuestros valores nos definen y nos impulsan a ser mejores cada día.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ValueCard icon="🏆" title="Calidad Garantizada">
                Solo ofrecemos repuestos de marcas reconocidas que cumplen con los más altos estándares de calidad.
              </ValueCard>
              <ValueCard icon="🤝" title="Asesoría Experta">
                Nuestro equipo está listo para ayudarte a encontrar el repuesto exacto que necesitas.
              </ValueCard>
              <ValueCard icon="📦" title="Amplia Variedad">
                Contamos con un extenso catálogo de productos para una gran diversidad de marcas y modelos.
              </ValueCard>
              <ValueCard icon="⭐" title="Experiencia Comprobada">
                Años en el sector nos respaldan como un proveedor de confianza para clientes y talleres.
              </ValueCard>
            </div>
          </div>
        </section>

        {/* Brands Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800">Trabajamos Con Las Mejores Marcas</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2014/09/chevrolet-logo-2-1.png" alt="Chevrolet" />
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2020/02/mazda-logo-1.png" alt="Mazda" />
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2014/11/renault-logo-2.png" alt="Renault" />
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2014/10/toyota-logo-1-1.png" alt="Toyota" />
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2015/02/ford-logo-1.png" alt="Ford" />
              <BrandLogo src="https://logodownload.org/wp-content/uploads/2014/09/nissan-logo-1.png" alt="Nissan" />
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">¿No Encuentras Lo Que Buscas?</h2>
            <p className="text-gray-600 mb-8">
              Regístrate para guardar tus búsquedas o contáctanos directamente. Nuestro equipo está listo para ayudarte a encontrar ese repuesto específico que necesitas.
            </p>
            <Link href="/register" className="bg-red-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition duration-300">Registrarse Ahora</Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Autopartes Express</h3>
              <p className="text-gray-400">Tu aliado de confianza en repuestos automotrices. Calidad y servicio que marcan la diferencia.</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Enlaces Rápidos</h3>
              <ul>
                <li><Link href="/" className="text-gray-400 hover:text-white">Inicio</Link></li>
                <li><Link href="/products" className="text-gray-400 hover:text-white">Productos</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-white">Sobre Nosotros</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Contacto</h3>
              <p className="text-gray-400">Dirección: Calle Falsa 123, Ciudad</p>
              <p className="text-gray-400">Email: info@autopartes.com</p>
              <p className="text-gray-400">Teléfono: +123 456 7890</p>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Autopartes Express. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
