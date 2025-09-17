import { useState, useEffect } from "react";
import {useTranslation} from "react-i18next";
import FooterDialog from "./FooterDialog";

const Footer = () => {
  const {t} = useTranslation();
  const [openTooltip, setOpenTooltip] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  useEffect(() => {
    document.body.style.overflow = openDialog ? 'hidden' : 'auto';
  }, [openDialog]);

  return (
    <footer id="footer" className="snap-center bg-[var(--bg-footer)] text-[var(--color-on-primary)] pb-6">
      <div className="flex flex-col items-center mx-auto px-5">
        <div className="relative w-full flex items-center justify-center my-6">
          <div className="h-[4px] w-11/12 rounded-full bg-gradient-to-r from-transparent via-[var(--color-secondary)] to-transparent"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="text-lg font-semibold text-center md:text-left">Guillaume Hostache</p>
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
                className="relative flex items-center text-[var(--color-secondary)] hover:text-white transition-colors duration-200"
                onMouseEnter={() => setOpenTooltip(true)}
                onMouseLeave={() => setOpenTooltip(false)}
              >
                <i className="fa-solid fa-circle-info cursor-pointer text-lg"></i>

                {openTooltip && (
                  <div
                    className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-[var(--color-on-background)] text-[var(--color-background)] text-xs rounded-md px-2 py-1 whitespace-nowrap shadow-lg z-10">
                    {t("footer.tooltipText")}
                    <div
                      className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[var(--color-on-background)]"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <p className="text-lg text-center font-semibold">{t("footer.copyrightText")}</p>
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
