import { useState, useEffect } from "react";
import {useTranslation} from "react-i18next";
import FooterDialog from "./FooterDialog";

const Footer = () => {
  const {t} = useTranslation();
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  useEffect(() => {
    document.body.style.overflow = openDialog ? 'hidden' : 'auto';
  }, [openDialog]);

  return (
    <footer id="footer" className="bg-[var(--bg-footer)] text-[var(--color-on-primary)] pb-8 pt-8">
      <div className="flex flex-col items-center mx-auto px-5">
        <div className="relative w-full flex items-center justify-center mb-6">
          <div className="h-[4px] w-11/12 rounded-full bg-gradient-to-r from-transparent via-[var(--color-secondary)] to-transparent"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 w-full max-w-7xl">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="text-lg font-semibold">{t("footer.name")}</p>
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/guillaume-hostache-a6b50b29a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-[var(--linkedin-color)] hover:text-white transition-colors duration-200"
              >
                <i className="fa-brands fa-linkedin text-lg"></i>
              </a>

              <a
                href="https://github.com/limeleon-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-[var(--github-color)] hover:text-white transition-colors duration-200"
              >
                <i className="fa-brands fa-github text-lg"></i>
              </a>

              <div
                className="relative tooltip tooltip-top flex items-center text-[var(--color-secondary)] hover:text-white transition-colors duration-200"
                data-tip={t("footer.tooltipText")}
              >
                <i className="fa-solid fa-circle-info cursor-pointer text-lg"></i>
              </div>
            </div>
          </div>
          <p className="text-sm md:text-lg text-center font-semibold">{t("footer.copyrightText")}</p>
          <button
            onClick={() => setOpenDialog(true)}
            className="text-lg font-semibold text-[var(--color-on-primary)] hover:text-[var(--color-secondary)] transition-colors duration-200"
          >
            {t("footer.mentionsLegalesText")}
          </button>
        </div>
      </div>
      {openDialog && <FooterDialog handleClose={() => setOpenDialog(false)} />}
    </footer>
  );
};

export default Footer;