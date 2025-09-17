import { useTranslation } from "react-i18next";

interface FooterDialogProps {
  handleClose: () => void;
}

const FooterDialog = ({ handleClose }: FooterDialogProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="dialog-backdrop fixed inset-0 flex items-center justify-center backdrop-blur-sm backdrop-brightness-25 z-50">
        <div className="dialog-container bg-[var(--bg-card)] rounded-2xl shadow-2xl p-8 max-w-6xl w-[95vw] max-h-[85vh] overflow-y-auto text-[var(--color-on-background)]">
          <div className="text-start">
            <h2 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">{t("footer.footerDialog.title")}</h2>

            {/* Informations sur l'éditeur et le directeur de la publication */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.editor.title")}</h3>
            <p className="mb-2">{t("footer.footerDialog.editor.intro")}</p>
            <p className="mb-1"><strong>{t("footer.footerDialog.editor.name")}</strong></p>
            <p className="mb-1">{t("footer.footerDialog.editor.address")}</p>
            <p className="mb-1"><strong>{t("global.phone")} :</strong> {t("footer.footerDialog.editor.phone")}</p>
            <p className="mb-4"><strong>{t("global.email")} :</strong> {t("footer.footerDialog.editor.email")}</p>

            {/* Hébergement */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.hosting.title")}</h3>
            <p className="mb-1"><strong>{t("footer.footerDialog.hosting.hostNameLabel")} :</strong> {t("footer.footerDialog.hosting.hostName")}</p>
            <p className="mb-1"><strong>{t("footer.footerDialog.hosting.addressLabel")} :</strong> {t("footer.footerDialog.hosting.address")}</p>
            <p className="mb-4"><strong>{t("footer.footerDialog.hosting.websiteLabel")} :</strong> <a href={t("footer.footerDialog.hosting.website")} target="_blank" rel="noopener noreferrer" className="link link-hover text-[var(--color-primary)]">{t("footer.footerDialog.hosting.website")}</a></p>

            {/* Conditions générales d'utilisation */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.usage.title")}</h3>
            <p className="mb-2">{t("footer.footerDialog.usage.part1")}</p>
            <p className="mb-2">{t("footer.footerDialog.usage.part2")}</p>
            <p className="mb-2">{t("footer.footerDialog.usage.part3")}</p>
            <p className="mb-2">{t("footer.footerDialog.usage.part4")}</p>

            {/* Protection des données personnelles */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.dataProtection.title")}</h3>
            <p className="mb-2">{t("footer.footerDialog.dataProtection.intro")}</p>
            <p className="mb-1"><strong>{t("footer.footerDialog.dataProtection.rgpd")} :</strong></p>
            <p className="mb-4">{t("footer.footerDialog.dataProtection.part1")}</p>

            {/* Liens hypertextes */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.hyperlinks.title")}</h3>
            <p className="mb-4">{t("footer.footerDialog.hyperlinks.part1")}</p>

            {/* Loi applicable et juridiction compétente */}
            <h3 className="text-xl font-bold mt-6 mb-2 text-[var(--color-primary)]">{t("footer.footerDialog.applicableLaw.title")}</h3>
            <p className="mb-2">{t("footer.footerDialog.applicableLaw.part1")}</p>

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
      </div>
    </>
  );
};

export default FooterDialog;