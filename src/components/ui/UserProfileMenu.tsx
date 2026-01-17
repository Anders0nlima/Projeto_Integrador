import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LayoutDashboard, LogOut, ChevronDown } from 'lucide-react';
import { Button } from './button';
import { useAppContext, UserRole } from '../../App';

interface UserProfileMenuProps {
  userName: string;
  userRole: UserRole;
}

export default function UserProfileMenu({ userName, userRole }: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { setUserRole } = useAppContext();

  const getPanelRoute = () => {
    switch (userRole) {
      case 'admin':
        return '/admin';
      case 'professional':
        return '/professional';
      case 'client':
        return '/client';
      default:
        return '/';
    }
  };

  const getPanelLabel = () => {
    switch (userRole) {
      case 'admin':
        return 'Painel Administrativo';
      case 'professional':
        return 'Painel do Profissional';
      case 'client':
        return 'Minha Área';
      default:
        return 'Meu Painel';
    }
  };

  const handleAccessPanel = () => {
    navigate(getPanelRoute());
    setIsOpen(false);
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsOpen(false);
    navigate('/');
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 hover:bg-muted rounded-lg px-3 py-2 transition-colors"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
          <span className="text-sm text-black font-semibold">
            {getInitials(userName)}
          </span>
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm text-foreground font-medium">{userName}</p>
          <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-card border border-secondary/30 rounded-lg shadow-xl overflow-hidden z-50">
          {/* User Info Header */}
          <div className="p-4 bg-gradient-to-br from-card to-muted border-b border-secondary/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <span className="text-base text-black font-semibold">
                  {getInitials(userName)}
                </span>
              </div>
              <div>
                <p className="text-foreground font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
              </div>
            </div>
          </div>

          {/* Menu Options */}
          <div className="p-2">
            <button
              onClick={handleAccessPanel}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors text-left group"
            >
              <LayoutDashboard className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-foreground group-hover:text-primary">
                  {getPanelLabel()}
                </p>
                <p className="text-xs text-muted-foreground">Acessar área privada</p>
              </div>
            </button>
          </div>

          <div className="border-t border-secondary/30 p-2">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 transition-colors text-left group"
            >
              <LogOut className="w-5 h-5 text-destructive" />
              <div>
                <p className="text-sm text-destructive">Sair da Conta</p>
                <p className="text-xs text-muted-foreground">Encerrar sessão</p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
