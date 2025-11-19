import { FadeInView } from '../animation/FadeInView';

export function BioelectricHealing() {
  return (
    <section className="py-24 md:py-32">
      <FadeInView>
        <div className="text-center mb-20 md:mb-28">
          <div className="w-24 h-px bg-strata-red mx-auto mb-8"></div>
          <h2 className="font-futura text-5xl md:text-6xl font-bold text-strata-red uppercase tracking-wide">
            The Body | Bioelectric Healing
          </h2>
        </div>
      </FadeInView>

      {/* Three Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 max-w-6xl mx-auto">
        {/* Card 1: Energizing Body Cells */}
        <FadeInView delay={0.1}>
          <div className="text-center space-y-6 px-4">
            {/* Minimalist Circle Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full border-2 border-strata-red flex items-center justify-center">
                <div className="w-3 h-3 bg-strata-red rounded-full"></div>
              </div>
            </div>
            
            <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
              Energizing Body Cells
            </h3>
            
            <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
              Studies have shown that microcurrent with specific frequencies can increase ATP (adenosine triphosphate) production, which provides cells with the energy required to regenerate and stay healthy. Some scientists consider aging due to a lack of ATP - not enough for the cells to maintain at its peak performance. Energized Cells = Healthier Body.
            </p>
          </div>
        </FadeInView>

        {/* Card 2: Aligning Your Body's Currents */}
        <FadeInView delay={0.2}>
          <div className="text-center space-y-6 px-4">
            {/* Minimalist Triangle Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 flex items-center justify-center">
                <div className="w-0 h-0 border-l-6 border-r-6 border-b-10 border-l-transparent border-r-transparent border-b-strata-red"></div>
              </div>
            </div>
            
            <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
              Aligning Your Body&apos;s Currents
            </h3>
            
            <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
              Bioelectric currents can travel deep into muscles for deep healing which traditional therapies are inept at. Compared to healthy tissues, injured or unhealthy tissues have a different electrical pattern, which will absorb the bioelectric frequency and start resonating with this optimal frequency that accelerates recovery, being a safe and drug-free option.
            </p>
          </div>
        </FadeInView>

        {/* Card 3: Balances Nervous System */}
        <FadeInView delay={0.3}>
          <div className="text-center space-y-6 px-4">
            {/* Minimalist Line Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 flex items-center justify-center">
                <div className="space-y-2">
                  <div className="w-12 h-0.5 bg-strata-red"></div>
                  <div className="w-8 h-0.5 bg-strata-red ml-2"></div>
                  <div className="w-12 h-0.5 bg-strata-red"></div>
                </div>
              </div>
            </div>
            
            <h3 className="font-futura text-2xl md:text-3xl font-bold text-strata-red uppercase tracking-wide">
              Balances Nervous System
            </h3>
            
            <p className="font-futura text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
              Bioelectricity helps activate and balance your nervous system. A balanced nervous system stabilizes and regulates the healthy function of organs such as the heart, stomach and intestines. In TCM, this is known as un-blocking &apos;Qi&apos;. Bioelectric therapy helps to clear meridians of blocked Qi, enabling energy to flow freely to promote healing and regeneration.
            </p>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
