import { BeforeAfterSection } from './components/BeforeAfterSection';
import { EstimateSteps } from './components/EstimateSteps';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { StandardsSection } from './components/StandardsSection';
import { StickyBar } from './components/StickyBar';

export default function App() {
  return (
    <div className="min-h-dvh bg-graphite text-ink sm:bg-graphite-deep sm:py-6">
      {/* На дескопе — центрированная «рамка телефона» шириной 480px.
          overflow-clip (не hidden!) не создаёт scroll-контейнер,
          поэтому position: sticky у нижней панели работает корректно. */}
      <div
        id="top"
        className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col overflow-clip bg-graphite sm:min-h-[calc(100dvh-3rem)] sm:rounded-[28px] sm:border sm:border-line sm:shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
      >
        <Header />

        {/* Внутренняя обёртка ограничивает зону sticky: панель никогда
            не залезет на футер, а остановится прямо над ним. */}
        <div className="flex flex-1 flex-col">
          <main className="flex-1">
            <Hero />
            <ServicesSection />
            <BeforeAfterSection />
            <EstimateSteps />
            <StandardsSection />
          </main>
          <StickyBar />
        </div>

        <Footer />
      </div>
    </div>
  );
}
