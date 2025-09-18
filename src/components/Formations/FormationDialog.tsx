import { useTranslation } from "react-i18next";
import formationJsonData from "../../data/formations.json";

interface FormationDialogProps {
  formation: (typeof formationJsonData)[0];
  handleClose: () => void;
}

const FormationDialog = ({ formation, handleClose }: FormationDialogProps) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "fr" ? "Fr" : "En";

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm backdrop-brightness-25 z-50">
      <div className="bg-[var(--bg-card)] rounded-2xl shadow-2xl p-6 md:p-8 w-[500px] max-w-[90vw] border border-[var(--border-card)] border-opacity-20 relative">
        <h3 className="font-bold text-lg md:text-xl mb-2 text-[var(--color-on-background)]">
          {formation[`title${lang}` as keyof ((typeof formationJsonData)[0])] ?? ""}
        </h3>
        <p className="text-sm md:text-base text-[var(--color-primary)] mb-1">
          {formation[`school${lang}` as keyof ((typeof formationJsonData)[0])] ?? ""}
        </p>
        <p className="text-xs md:text-sm text-[var(--color-on-background)] mb-2">
          {formation[`periode${lang}` as keyof ((typeof formationJsonData)[0])] ?? ""}
        </p>
        <p className="text-sm md:text-base mt-2 mb-2 text-[var(--color-on-background)] text-justify">{formation[`description${lang}` as keyof ((typeof formationJsonData)[0])] ?? ""}</p>

        {formation[`skills${lang}` as keyof ((typeof formationJsonData)[0])] && (
          <div className="mb-4 flex flex-wrap gap-2">
            {(formation[`skills${lang}` as keyof ((typeof formationJsonData)[0])] as string[])?.map(
              (skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-semibold
                  bg-[var(--color-secondary)] text-[var(--color-on-secondary)] border border-[var(--color-on-secondary)]"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        )}

        <div className="flex gap-3 justify-end mt-4">
          <a
            href={formation.schoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold hover:bg-[var(--color-primary-hover)] transition-colors duration-200"
          >
            {t("formations.learnMoreBtn")}
          </a>
          <button
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-black font-semibold transition-colors duration-200"
            onClick={handleClose}
          >
            {t("formations.closeBtn")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormationDialog;