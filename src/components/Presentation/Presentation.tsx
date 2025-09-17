import { scrollToSection } from "../../utils/scrollToSection.utils";
import { useTranslation } from "react-i18next";

const Presentation = () => {
  const { t } = useTranslation();
  return (
    <section
      id="presentations"
      className="h-screen snap-center flex flex-col justify-center items-center bg-[var(--color-background)] pt-20"
    >
      {/* Presentation Card */}
      <div className="border-3 border-[var(--color-primary)] rounded-2xl p-4 max-w-5xl w-full mt-5 bg-[var(--bg-card)] shadow-md">
        <div className="flex justify-center mb-8">
          <h1 className="px-6 py-4 text-3xl font-semibold bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded-lg shadow-lg border-2 border-[var(--color-background)] flex items-center gap-3">
            <i className="fa-solid fa-laptop-code text-[var(--color-on-primary)] text-3xl"></i>
            {t("presentations.titre")}
          </h1>
        </div>

        <div className="text-center space-y-6 mb-8 text-[var(--color-on-background)]">
          <p className="text-xl font-medium">
            {t("presentations.presentationText")}
          </p>
          <p className="text-xl font-medium">
            {t("presentations.objectifText")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://www.linkedin.com/in/guillaume-hostache-a6b50b29a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-[var(--linkedin-color)] text-white rounded-lg hover:bg-[var(--linkedin-hover)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--linkedin-color)] font-medium shadow-md"
            >
              <i className="fa-brands fa-linkedin text-xl"></i>
              <span>{t("presentations.linkedinButtonLabel")}</span>
            </a>
            <a
              href="https://github.com/limeleon-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-[var(--github-color)] text-white rounded-lg hover:bg-[var(--github-hover)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--github-color)] font-medium shadow-md"
            >
              <i className="fa-brands fa-github text-xl"></i>
              <span>{t("presentations.githubButtonLabel")}</span>
            </a>
          </div>
          <a
            href="documents/cv-guillaume-hostache.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-[var(--color-tertiary)] text-[var(--color-on-primary)] rounded-lg hover:bg-[var(--color-tertiary-hover)] transition-all duration-300 shadow-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--color-tertiary)] text-lg"
          >
            <i className="fa-solid fa-download text-lg"></i>
            <span>{t("presentations.cvButtonLabel")}</span>
          </a>
        </div>
      </div>

      {/* Animated Chevron */}
      <div className="animate-bounce mt-8">
        <div
          className="flex flex-col items-center cursor-pointer p-2 text-[var(--color-primary)]"
          onClick={() => scrollToSection("competences")}
        >
          <i className="fa-solid fa-chevron-down text-3xl"></i>
        </div>
      </div>
    </section>
  );
};

export default Presentation;
