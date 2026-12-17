import { Award, Gem, Shield } from 'lucide-react';

export function HeritageSection() {
  const pillars = [
    {
      index: '01.',
      title: 'Bikaneri Jadau & Uncut Polki',
      body: 'Each syndicate polki diamond is hand-set over 24K kundan foil using centuries-old Rajasthani lakha frameworks—preserving organic shimmer without prong obstruction.',
      icon: Gem,
    },
    {
      index: '02.',
      title: 'Burmese Ruby Selection',
      body: 'Our gemmologists grade every cabochon and faceted oval ruby under natural Jaipur daylight for deep royal maroon saturation and inner fire.',
      icon: Award,
    },
    {
      index: '03.',
      title: 'Kiln-Fired Maroon Meenakari',
      body: 'The reverse face of every bridal necklace and kada is hand-chased and enameled in deep burgundy vitreous glass so the heirloom feels luminous from every angle.',
      icon: Shield,
    },
  ];

  return (
    <section
      id="heritage"
      aria-labelledby="heritage-heading"
      className="scroll-mt-20 border-y border-[#5E1825] bg-[#380B13] text-[#FAF6F0]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E6C98A] uppercase">
              Atelier Craftsmanship · Johari Bazaar
            </p>
            <h2
              id="heritage-heading"
              className="font-display text-balance mt-3 text-3xl font-semibold tracking-[0.01em] text-[#FAF6F0] sm:text-4xl"
            >
              Three Generations of Royal Gold &amp; Maroon Craft
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed tracking-[0.01em] text-[#E9DDD2]">
              Every Shehzaadii heirloom passes nineteen bench inspections before
              receiving its atelier seal and individual gemmological dossier.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.index}
                className="flex flex-col justify-between rounded-lg border border-[#6E2331] bg-[#46101A] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-semibold text-[#D4AF37]">
                      {pillar.index}
                    </span>
                    <Icon className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#FAF6F0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-[#E4D5C7]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
