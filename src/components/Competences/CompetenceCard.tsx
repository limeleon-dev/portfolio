import { useState } from "react";
import { useTranslation } from "react-i18next";
import competencesJsonData from "../../data/competences.json";

const CompetenceCard = ({ competence }: { competence: (typeof competencesJsonData)[0] }) => {
  const { i18n } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const firstColor = competence.firstIconColor;
  const secondaryColor = competence.secondIconColor ?? firstColor;
  const tooltipText = i18n.language === "fr" ? competence.descFr : competence.descEn;

  return (
    <div
      className={`relative tooltip tooltip-top transition-all duration-300 ${isHovered ? 'z-10' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-tip={tooltipText}
    >
      <div
        className={`
          flex flex-col items-center justify-center gap-2 p-6 md:p-8 rounded-lg border-2
          border-[var(--border-card)] bg-[var(--bg-card)] transition-all duration-300
          cursor-pointer hover:border-transparent hover:shadow-lg hover:scale-105
          w-full h-full
        `}
        style={{
          border: isHovered ? `2px solid ${firstColor}` : `2px solid var(--border-card)`,
          backgroundColor: isHovered ? `${firstColor}20` : "var(--bg-card)",
          boxShadow: isHovered ? `0 0 10px 0 ${firstColor}80` : "none",
        }}
      >
        <div className="flex items-center gap-1 mb-1">
          <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
            <i className={`${competence.firstIcon} text-3xl md:text-4xl lg:text-5xl`} style={{ color: firstColor }}></i>
          </div>
          {competence.secondIcon && (
            <>
              <span className="text-[var(--color-on-background)] mx-1">|</span>
              <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
                <i className={`${competence.secondIcon} text-3xl md:text-4xl lg:text-5xl`} style={{ color: secondaryColor }}></i>
              </div>
            </>
          )}
        </div>
        <span className="text-sm md:text-lg font-medium text-center whitespace-nowrap text-[var(--color-on-background)]">{competence.label}</span>
      </div>
    </div>
  );
};

export default CompetenceCard;