import { useTranslation } from "react-i18next";
import formationJsonData from "../../data/formations.json";

interface FormationCardProps {
  formation: (typeof formationJsonData)[0];
  onClick: () => void;
}

const FormationCard = ({ formation, onClick }: FormationCardProps) => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <li key={formation.id} className="step step-primary w-full" data-content="">
        <div className="grid grid-cols-[auto,1fr] gap-6 w-full items-stretch">
          <div className="bg-white border border-gray-300 rounded-xl p-6 my-5 flex items-center justify-between w-full">
            <div className="flex flex-col text-left flex-1">
              <h3 className="text-lg font-semibold mb-1">
                {i18n.language === "fr" ? formation.titleFr : formation.titleEn}
              </h3>
              <span className="text-base text-primary-dark font-medium mb-1">
                {i18n.language === "fr" ? formation.periodeFr : formation.periodeEn} • {i18n.language === "fr" ? formation.schoolFr : formation.schoolEn}
              </span>
            </div>
            <div
              className="ml-4 px-4 py-2 rounded-lg bg-secondary text-[var(--color-on-secondary)] font-semibold hover:bg-primary-dark transition">
              {i18n.language === "fr" ? formation.levelFr : formation.levelEn}
            </div>
            <button
              className="ml-4 px-4 py-2 rounded-xl bg-accent text-white font-semibold hover:bg-accent-700 transition cursor-pointer"
              onClick={onClick}
            >
              {t("formations.learnMoreBtn")}
            </button>
          </div>
        </div>
      </li>
    </>
  );
};

export default FormationCard;