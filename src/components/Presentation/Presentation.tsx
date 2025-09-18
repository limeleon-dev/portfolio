import { scrollToSection } from "../../utils/scrollToSection.utils";
import { useTranslation } from "react-i18next";

const Presentation = () => {
  const { t } = useTranslation();
  return (
    <section
      id="presentations"
      className="min-h-screen snap-center flex flex-col justify-center items-center bg-[var(--color-background)] px-4 sm:px-8 pt-8"
    >
      {/* Presentation Card */}
      <div className="border-3 border-[var(--color-primary)] rounded-2xl p-6 md:p-8 max-w-5xl w-full mt-5 bg-[var(--bg-card)] shadow-md">
        <div className="flex justify-center mb-6 md:mb-8">
          <h1 className="px-4 py-2 sm:px-6 sm:py-4 text-xl sm:text-2xl font-semibold bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded-lg shadow-lg border-2 border-[var(--color-background)] flex items-center gap-2 sm:gap-3 text-center">
            <i className="fa-solid fa-laptop-code text-[var(--color-on-primary)] text-xl sm:text-2xl"></i>
            {t("presentations.titre")}
          </h1>
        </div>

        <div className="text-center space-y-4 md:space-y-6 mb-6 md:mb-8 text-[var(--color-on-background)]">
          <p className="text-base sm:text-lg md:text-xl font-medium">
            {t("presentations.presentationText")}
          </p>
          <p className="text-base sm:text-lg md:text-xl font-medium">
            {t("presentations.objectifText")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4 md:gap-6">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="https://www.linkedin.com/in/guillaume-hostache-a6b50b29a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-3 bg-[var(--linkedin-color)] text-white rounded-lg hover:bg-[var(--linkedin-hover)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--linkedin-color)] font-medium shadow-md text-sm sm:text-base"
            >
              <i className="fa-brands fa-linkedin text-xl"></i>
              <span>{t("presentations.linkedinButtonLabel")}</span>
            </a>
            <a
              href="https://github.com/limeleon-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-3 bg-[var(--github-color)] text-white rounded-lg hover:bg-[var(--github-hover)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--github-color)] font-medium shadow-md text-sm sm:text-base"
            >
              <i className="fa-brands fa-github text-xl"></i>
              <span>{t("presentations.githubButtonLabel")}</span>
            </a>
          </div>
          <a
            href="documents/cv-guillaume-hostache.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 bg-[var(--color-tertiary)] text-[var(--color-on-primary)] rounded-lg hover:bg-[var(--color-tertiary-hover)] transition-all duration-300 shadow-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--color-tertiary)] text-lg sm:text-xl w-full sm:w-auto mt-4 sm:mt-0"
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