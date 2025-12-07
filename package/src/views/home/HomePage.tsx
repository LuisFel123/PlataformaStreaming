import React from 'react';
import { useNavigate } from 'react-router-dom';

const proyectos = [
  {
    titulo: 'Sistema de Gestión Escolar',
    descripcion: 'Aplicación web para gestionar alumnos, inscripciones y documentos.',
    imagen: 'https://via.placeholder.com/300x200',
    link: '#',
  },
  {
    titulo: 'Marketplace Artesanías',
    descripcion: 'Plataforma para vender artesanías oaxaqueñas con pagos integrados.',
    imagen: 'https://via.placeholder.com/300x200',
    link: '#',
  },
  {
    titulo: 'App de Inventario SOFIPA',
    descripcion: 'Sistema POS para micro-comercios con alertas ABC de inventario.',
    imagen: 'https://via.placeholder.com/300x200',
    link: '#',
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  const irAlLogin = () => {
    navigate('/auth/login');
  };
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Cabecera */}
      <header className="bg-indigo-600 text-white py-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold">¡Bienvenido a LuFraTech!</h1>
          <p className="mt-2 text-lg">
            Aquí podrás pedir información aceca de algún proyecto de software que necesites.
          </p>
        </div>
        <button onClick={irAlLogin}>Iniciar sesión</button>
      </header>

      {/* Sección proyectos */}
      <section className="max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-semibold text-center mb-8">Mis Proyectos</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img src={p.imagen} alt={p.titulo} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{p.titulo}</h3>
                <p className="text-sm mt-2">{p.descripcion}</p>
                <a
                  href={p.link}
                  className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  Ver proyecto
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-4 text-center">
        © {new Date().getFullYear()} Tu Nombre |{' '}
        <a href="mailto:tucorreo@example.com" className="text-indigo-600 underline">
          Contacto
        </a>
      </footer>
    </div>
  );
}
