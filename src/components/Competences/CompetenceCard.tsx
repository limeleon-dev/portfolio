import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

interface Competence {
  label: string;
  firstIcon: string;
  secondIcon?: string;
  descFr: string;
  descEn: string;
  firstIconColor: string;
  secondIconColor?: string;
  hoverColor?: string;
}

const CompetenceCard = ({ competence, index }: { competence: Competence; index: number }) => {
  const { i18n } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const mainColor = competence.firstIconColor;
  const hoverColor = competence.hoverColor || mainColor;
  const secondaryColor = competence.secondIconColor || mainColor;
  const tooltipText = i18n.language === "fr" ? competence.descFr : competence.descEn;

  return (
    <div
      className={`relative tooltip tooltip-top transition-all duration-300 ${isHovered ? 'z-10' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-tip={tooltipText}
      style={{
        "--tooltip-bg": hoverColor,
        "--tooltip-color": "#fff",
      }}
    >
      <div
        className={`
          flex flex-col items-center justify-center gap-2 p-6 md:p-8 rounded-lg border-2
          border-[var(--border-card)] bg-[var(--bg-card)] transition-all duration-300
          cursor-pointer hover:border-transparent hover:shadow-lg hover:scale-105
          w-[clamp(10rem, 15vw, 20rem)] h-[clamp(8rem, 10vw, 15rem)]
        `}
        style={{
          border: isHovered ? `2px solid ${hoverColor}` : `2px solid var(--border-card)`,
          backgroundColor: isHovered ? `${hoverColor}20` : "var(--bg-card)",
          boxShadow: isHovered ? `0 0 10px 0 ${hoverColor}80` : "none",
        }}
      >
        <div className="flex items-center gap-1 mb-1">
          <div className="w-8 h-8 flex items-center justify-center">
            <i className={`${competence.firstIcon} text-2xl lg:text-3xl`} style={{ color: mainColor }}></i>
          </div>
          {competence.secondIcon && (
            <>
              <span className="text-[var(--color-on-background)]">|</span>
              <div className="w-8 h-8 flex items-center justify-center">
                <i className={`${competence.secondIcon} text-2xl lg:text-3xl`} style={{ color: secondaryColor }}></i>
              </div>
            </>
          )}
        </div>
        <span className="text-sm lg:text-base font-medium text-center whitespace-nowrap text-[var(--color-on-background)]">{competence.label}</span>
      </div>
    </div>
  );
};

export default CompetenceCard;