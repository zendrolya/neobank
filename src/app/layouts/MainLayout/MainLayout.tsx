import { Outlet } from 'react-router-dom';
import { Header } from '@/widgets/Header';
import { Footer } from '@/widgets/Footer';
import './MainLayout.scss';

export function MainLayout() {
  return (
    <div className="main-layout">
      <div className="main-layout__wrapper">
        <Header />
        <main className="main-layout__content" id="main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
