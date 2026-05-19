import {
  FluidBackground,
  Header,
  DownloadAppButton,
  Hero,
  CategoryFilter,
  ProductCarousel,
  Footer
} from './components';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans">
      <FluidBackground />

      <Header />

      <main className="relative pt-1 md:pt-6">
        {/* Descargar App: solo mobile, debajo del header y sobre el título */}
        <div className="lg:hidden px-6 max-w-7xl mx-auto w-full mb-8">
          <DownloadAppButton className="w-full flex justify-center px-5 py-3" />
        </div>

        <Hero />

        <CategoryFilter />

        <ProductCarousel />
      </main>

      <Footer />
    </div>
  );
}
