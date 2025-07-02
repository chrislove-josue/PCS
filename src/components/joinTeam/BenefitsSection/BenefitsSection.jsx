import React from 'react';
import ArrowDownIcon from '../ArrowDownIcon/ArrowDownIcon';
import BenefitCard from '../BenefitCard/BenefitCard';

const BenefitsSection = () => {
  return (
    <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
      justify-center
      items-stretch
      gap-3 md:gap-4 lg:gap-5
      mt-6 md:mt-8 lg:mt-10
      w-full
      px-2 md:px-3
      mb-10 md:mb-12 lg:mb-14
    ">
      {/* Benefit 1 */}
      <BenefitCard
        title="Participer activement à la gestion et à la supervision des matchs et tournois."
        className="min-h-[150px]"
      >
        <ArrowDownIcon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
      </BenefitCard>

      {/* Benefit 2 */}
      <BenefitCard
        title="Bénéficier d'une rémunération attrayante pour vos services et votre expertise."
        className="min-h-[150px]"
      >
        <ArrowDownIcon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
      </BenefitCard>

      {/* Benefit 3 */}
      <BenefitCard
        title="Accéder à une formation continue pour perfectionner vos compétences."
        className="min-h-[150px]"
      >
        <ArrowDownIcon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
      </BenefitCard>
    </div>
  );
};

export default BenefitsSection;
// dernière verion 