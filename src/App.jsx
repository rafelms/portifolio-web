import { Routes, Route, Outlet } from 'react-router-dom';
import Home from '@/pages/Home';
import ProjectDetails from '@/pages/ProjectDetails';
import NotFound from '@/pages/NotFound';
import Header from '@/components/layout/Header';
import TabBar from '@/components/layout/TabBar';
import Footer from '@/components/layout/Footer';
import { PixelCursorTrail } from '@/components/ui/pixel-trail';
import ScrollToTop from '@/components/utils/ScrollToTop';

function MainLayout() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<ProjectDetails />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <TabBar />
      <PixelCursorTrail />
    </div>
  );
}

export default App;
