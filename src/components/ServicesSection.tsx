import { useState } from 'react';
import { services, type Service } from '../config/siteData';
import { SectionTitle } from './SectionTitle';
import { ServiceCard } from './ServiceCard';
import { ServiceSheet } from './ServiceSheet';

export function ServicesSection() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="services" className="px-5 pb-7">
      <SectionTitle eyebrow="Услуги мастерской" title="Что мы делаем" />

      <div className="grid grid-cols-2 gap-2.5">
        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={setActive}
            featured={services.length % 2 === 1 && index === services.length - 1}
          />
        ))}
      </div>

      {active && <ServiceSheet service={active} onClose={() => setActive(null)} />}
    </section>
  );
}
