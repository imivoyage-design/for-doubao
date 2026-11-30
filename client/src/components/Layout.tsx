import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { GraduationCap, User, Settings, LogOut, Menu, X, LogIn, Compass, Bookmark } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Image } from '@client/src/components/ui/image';

const Layout = () => {
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === 'admin';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name.slice(0, 1).toUpperCase();
  };

  return (
    <div className="campus-app">
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="campus-brand">
            <span className="brand-mark"><GraduationCap /></span>
            <span>校园论坛<small>CAMPUS COMMUNITY</small></span>
          </NavLink>

          <nav className="desktop-nav" aria-label="主导航">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-item ${
                  isActive
                    ? 'is-active'
                    : ''
                }`
              }
            >
              <Compass className="size-4" /> 校园广场
            </NavLink>
            <NavLink to={user ? '/profile' : '/login'} className="nav-item"><Bookmark className="size-4" /> 我的空间</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={mobileMenuOpen ? '关闭导航' : '打开导航'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>

            {loading ? (
              <div className="size-7 rounded-full bg-slate-100 animate-pulse" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 px-2">
                    <Avatar className="size-7">
                      {user.avatarUrl ? (
                        <Image src={user.avatarUrl} alt={user.nickname} className="object-cover w-full h-full rounded-full" />
                      ) : (
                        <AvatarFallback className="text-xs bg-teal-100 text-teal-600">
                          {user.nickname ? getInitials(user.nickname) : 'U'}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="hidden sm:inline text-sm font-medium text-slate-700">
                      {user.nickname || '用户'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="size-4" />
                    个人中心
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem onClick={() => navigate('/admin')}>
                      <Settings className="size-4" />
                      管理后台
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600"
                  >
                    <LogOut className="size-4" />
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => navigate('/login')}
              >
                <LogIn className="size-4" />
                登录
              </Button>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="移动导航" className="md:hidden border-t border-slate-100 px-4 py-3 space-y-2 bg-white">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-teal-50 text-teal-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              校园广场
            </NavLink>
            <NavLink to={user ? '/profile' : '/login'} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm">我的空间</NavLink>
          </nav>
        )}
      </header>

      <main id="main-content" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>校园论坛 <span className="footer-divider">/</span> 让交流，在校园发生。</span>
          <span>© 2026 Campus Community</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
