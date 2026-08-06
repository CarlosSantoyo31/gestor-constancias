import { useNavigate } from 'react-router-dom';
import utmaLogo from '../assets/utma.png';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-primary-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => navigate('/')}
            className="flex items-center hover:opacity-90 transition-opacity"
          >
            <img
              src={utmaLogo}
              alt="Universidad Tecnológica Metropolitana"
              className="h-12 w-auto"
            />
          </button>
          <div className="hidden sm:block text-xs text-gray-300">
            Portal de Constancias Automatizadas
          </div>
        </div>
      </div>
    </nav>
  );
}
