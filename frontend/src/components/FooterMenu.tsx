import { useNavigate, useLocation } from 'react-router-dom';

const links = [
  { label: 'Formulario', path: '/' },
  { label: 'Pago administrativo', path: '/dashboard' },
];

export default function FooterMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-primary-600 text-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
      <div className="max-w-7xl mx-auto px-2">
        <div className="flex items-center justify-around overflow-x-auto">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => navigate(link.path)}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive(link.path)
                  ? 'text-accent-400 border-t-2 border-accent-400'
                  : 'text-gray-300 hover:text-white hover:bg-primary-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
