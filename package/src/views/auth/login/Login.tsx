import FullLogo from 'src/layouts/full/shared/logo/FullLogo';
import AuthLogin from '../authforms/AuthLogin';
import { Link } from 'react-router';


const gradientStyle = {
  backgroundImage: "url('/imagenes/personas.png')",
  backgroundSize: "cover",       // La imagen cubrirá todo el área
  backgroundPosition: "center",  // Centrada
  backgroundRepeat: "no-repeat", // Que no se repita
  height: "100vh",
};


const Login = () => {
  return (
    <div style={gradientStyle} className="relative overflow-hidden h-screen">
      <div className="flex h-full justify-center items-center px-4">
        <div className="rounded-xl shadow-md bg-white dark:bg-darkgray p-6 w-full md:w-96 border-none">
          <div className="flex flex-col gap-2 p-0 w-full">
            <div className="mx-auto">
              <FullLogo />
            </div>
            <p className="text-sm text-center text-dark my-3">Bienvenido</p>
            <p className="text-sm text-center text-dark mt-1">¡Ingresa tus credenciales!</p>
            <AuthLogin />
            <div className="flex gap-2 text-base text-ld font-medium mt-6 items-center justify-center">
              <p>¿Eres nuevo?</p>
              <Link to="/auth/register" className="text-primary text-sm font-medium">
                Crea tu cuenta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
