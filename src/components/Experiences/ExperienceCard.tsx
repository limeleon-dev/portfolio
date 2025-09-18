import { useState } from "react";
import { useTranslation } from "react-i18next";
import experiencesJsonData from "../../data/experiences.json";

interface ExperienceCardProps {
  exp: (typeof experiencesJsonData)[0];
  onClick: () => void;
}

const ExperienceCard = ({ exp, onClick }: ExperienceCardProps) => {
  const { t, i18n } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  const lang = i18n.language === "fr" ? "Fr" : "En";

  return (
    <div
      className={`relative tooltip tooltip-top rounded-2xl border-2 border-[var(--border-card)] bg-[var(--bg-card)] shadow-md p-6 w-full cursor-pointer transition-all duration-300
        ${isHovered ? 'shadow-lg' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-tip={t("experiences.tooltipText")}
      style={{
        border: isHovered ? `2px solid var(--color-primary)` : `2px solid var(--border-card)`,
        transform: isHovered ? `scale(1.02)` : `scale(1)`,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          {exp.logo && <img src={exp.logo} alt={exp[`company${lang}`] ?? ""} className="w-17 h-17 object-contain" />}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-[var(--color-on-secondary)]">
              {exp[`company${lang}`] ?? ""}
            </h3>
            <p className="text-sm md:text-base font-medium text-[var(--color-primary)]">
              {(exp[`title${lang}`] ?? "") + (exp[`type${lang}`] ? " - " + exp[`type${lang}`] : "")}
            </p>
            <p className="text-xs md:text-sm text-[var(--color-on-secondary)]">
              {(exp[`date${lang}`] ?? "") + (exp[`location${lang}`] ? ` • ${exp[`location${lang}`]}` : "")}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm md:text-base text-[var(--color-on-secondary)] text-justify">
        {exp[`context${lang}`] ?? ""}
      </p>

      {exp.website && (
        <div className="mt-4 text-left">
          <a
            href={exp.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[var(--border-card)] hover:bg-[var(--color-primary)] px-4 py-2 rounded-xl text-xs md:text-sm shadow-md"
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fa-solid fa-link mr-2"></i>
            {t("experiences.websiteButtonLabel")}
          </a>
        </div>
      )}
    </div>
  );
};

export default ExperienceCard;