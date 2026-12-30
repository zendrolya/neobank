import { Outlet } from 'react-router-dom';
import { Header } from '@/widgets/header';
import { Footer } from '@/widgets/footer';
import './MainLayout.scss';

export function MainLayout() {
  return (
    <div className="main-layout">
      <div className="main-layout__wrapper">
        <Header />
        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
