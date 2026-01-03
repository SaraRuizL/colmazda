import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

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

// Floating WhatsApp Button Component
const WhatsAppButton = () => (
    <a
      href="https://wa.me/1234567890" // Replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-transform transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657A8 8 0 018.343 7.343m9.314 9.314a8 8 0 01-9.314-9.314m0 0A8.003 8.003 0 004 8c0 4.418 3.582 8 8 8s8-3.582 8-8-3.582-8-8-8-8 3.582-8 8c0 .28.014.557.042.83" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    </a>
  );


export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [formStatus, setFormStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('Enviando...');
        // Here you would typically send the data to an API endpoint
        // For this example, we'll just simulate a successful submission.
        setTimeout(() => {
            setFormStatus('Mensaje enviado con éxito. ¡Gracias!');
            setFormData({ name: '', email: '', message: '' });
        }, 2000);
    };

  return (
    <div className="bg-gray-50">
      <Head>
        <title>Contacto - Autopartes Express</title>
        <meta name="description" content="Póngase en contacto con nosotros para cualquier consulta sobre repuestos." />
      </Head>

      <Navbar />

      <main className="py-20">
        <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-gray-900">Contáctanos</h1>
            <p className="mt-4 text-lg text-gray-600">Estamos aquí para ayudarte. Envíanos un mensaje o visítanos.</p>
        </div>

        <div className="mt-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 sm:px-6 lg:px-8">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Dirección</h3>
              <p className="text-gray-600">Calle Falsa 123, Springfield, CP 12345</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Teléfono y WhatsApp</h3>
              <p className="text-gray-600">+1 (234) 567-890</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Correo Electrónico</h3>
              <p className="text-gray-600">consultas@autopartesexpress.com</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Horarios de Atención</h3>
              <p className="text-gray-600">Lunes a Viernes: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-600">Sábados: 9:00 AM - 1:00 PM</p>
            </div>
            {/* Map */}
            <div className="h-64 w-full bg-gray-300 rounded-lg shadow-md">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.965449769398!2d-74.072092!3d4.60971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99a0a9a6b10f%3A0x6b8f7d9b8b6c5b1e!2sPlaza%20de%20Bol%C3%ADvar!5e0!3m2!1sen!2sco!4v1616000000000!5m2!1sen!2sco"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Ubicación de la tienda"
            ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un Mensaje</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">Nombre</label>
                <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} placeholder="Tu Nombre" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Correo Electrónico</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} placeholder="Tu Correo Electrónico" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Mensaje</label>
                <textarea name="message" id="message" rows="4" required value={formData.message} onChange={handleChange} placeholder="Tu Mensaje" className="w-full px-4 py-2 border border-gray-300 rounded-md"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-md font-semibold hover:bg-red-700">
                  Enviar Mensaje
                </button>
              </div>
              {formStatus && <p className="text-center text-gray-600">{formStatus}</p>}
            </form>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
