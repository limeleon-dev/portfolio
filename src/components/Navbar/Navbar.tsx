import { useTranslation } from "react-i18next";
import { scrollToSection } from "../../utils/scrollToSection.utils";
import { useState } from "react";
import ContactFormDialog from "../Contact/ContactFormDialog.tsx";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  const navigationItems = [
    { key: "competences", section: "competences" },
    { key: "formations", section: "formations" },
    { key: "experiences", section: "experiences" },
    { key: "realisations", section: "realisations" },
  ];

  const languageItems = [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
  ];

  return (
    <nav className="navbar fixed top-0 left-0 z-20 bg-[var(--bg-navbar)] shadow-sm">
      {/* Profile base informations */}
      <div className="navbar-start gap-4 ms-4">
        <button
          onClick={() => scrollToSection("presentations")}
          className="flex items-center gap-2"
        >
          <img
            src="assets/profil.webp"
            alt="Photo de profil - Guillaume Hostache"
            className="w-16 h-16 border-2 border-[var(--color-primary)] rounded-full object-cover"
          />
          <div className="flex flex-col text-start">
            <span className="font-bold text-xl text-[var(--text-navbar-link)]">
              {t("navbar.titre")}
            </span>
            <span className="font-medium text-lg text-[var(--text-navbar-link)]">
              {t("navbar.sousTitre")}
            </span>
          </div>
        </button>
      </div>

      {/* Navigation items */}
      <div className="navbar-center">
        <ul className="menu menu-horizontal gap-1">
          {navigationItems.map((item) => (
            <li key={item.key}>
              <button
                onClick={() => scrollToSection(item.section)}
                className="text-xl font-medium text-[var(--text-navbar-link)] hover:text-[var(--color-primary)] transition-colors duration-200"
              >
                {t(`navbar.${item.key}`)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Language and ContactFormDialog Button*/}
      <div className="navbar-end gap-4 me-4">
        <div className="dropdown dropdown-center">
          <label
            tabIndex={0}
            className="btn btn-soft bg-[var(--color-secondary)] text-[var(--color-on-secondary)] hover:bg-[var(--color-secondary-hover)] border-0 text-lg font-medium"
          >
            <i className="fa-solid fa-earth-europe"></i>
            <span className="">{t("navbar.langue")}</span>
            <i className="fa-solid fa-chevron-down"></i>
          </label>
          <ul className="dropdown-content menu rounded-box z-1 mt-1 w-42 p-2 shadow bg-[var(--bg-card)]">
            {languageItems.map((lang) => (
              <li key={lang.code}>
                <button
                  onClick={() => i18n.changeLanguage(lang.code)}
                  className="text-base font-medium text-[var(--color-on-secondary)] hover:bg-[var(--color-secondary)]"
                >
                  {lang.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={() => setOpenDialog(true)}
          className="btn btn-soft bg-[var(--color-tertiary)] text-[var(--color-on-primary)] hover:bg-[var(--color-tertiary-hover)] border-0 text-lg font-medium shadow-md"
        >
          <i className="fa-solid fa-paper-plane"></i>
          <span className="">{t("navbar.contact")}</span>
        </button>
      </div>
      {openDialog && <ContactFormDialog handleClose={() => setOpenDialog(false)} />}
    </nav>

  );
};

export default Navbar;
