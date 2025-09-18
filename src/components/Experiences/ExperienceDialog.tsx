import { useTranslation } from "react-i18next";
import experiencesJsonData from "../../data/experiences.json";

interface ExperienceDialogProps {
  exp: (typeof experiencesJsonData)[0];
  handleClose: () => void;
}

const ExperienceDialog = ({ exp, handleClose }: ExperienceDialogProps) => {
  const { i18n, t } = useTranslation();
  const lang = i18n.language === "fr" ? "Fr" : "En";

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm backdrop-brightness-25 z-50">
      <div
        className="bg-[var(--bg-card)] rounded-2xl shadow-2xl p-8 w-[60vw] relative border border-[var(--border-card)] border-opacity-20 max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-4">
          {exp.logo && <img src={exp.logo} alt={exp[`company${lang}`] ?? ""} className="w-20 h-20 object-contain"/>}
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-on-secondary)]">{exp[`company${lang}`] ?? ""}</h2>
            <p className="text-base font-medium text-[var(--color-primary)]">
              {(exp[`title${lang}`] ?? "") + (exp[`type${lang}`] ? " - " + exp[`type${lang}`] : "")}
            </p>
            <p className="text-sm text-[var(--color-on-secondary)]">
              {(exp[`date${lang}`] ?? "") + (exp[`location${lang}`] ? " • " + exp[`location${lang}`] : "")}
            </p>
          </div>
        </div>

        {exp.website && (
          <div className="mb-6">
            <a href={exp.website} target="_blank" rel="noopener noreferrer"
               className="btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-on-primary)] px-4 py-2 rounded-xl text-base shadow-md">
              <i className="fa-solid fa-link mr-2"></i> {t("experiences.websiteButtonLabel")}
            </a>
          </div>
        )}

        <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">{t("experiences.contextTitre")}</h3>
        <p className="text-base text-[var(--color-on-secondary)] text-justify mb-6">{exp[`context${lang}`] ?? ""}</p>

        <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">{t("experiences.detailsTitre")}</h3>
        <div className="whitespace-pre-line text-base text-[var(--color-on-secondary)] leading-relaxed mb-6">
          {exp[`details${lang}`] ?? ""}
        </div>

        <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">{t("experiences.competencesTitre")}</h3>
        <div className="flex flex-wrap gap-2">
          {exp[`skills${lang}`]?.map((skill: string, idx: number) => (
            <span key={idx}
                  className="badge bg-[var(--color-secondary)] border-2 border-[var(--color-primary)] text-[var(--color-on-secondary)] font-medium px-4 py-2 rounded-full">
              {skill ?? ""}
            </span>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button
            className="btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-on-primary)] px-6 py-3 rounded-xl text-base"
            onClick={handleClose}
          >
            {t("footer.footerDialog.closeButtonLabel")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceDialog;