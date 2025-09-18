import { useFormik } from "formik";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getContactValidation } from "./ContactValidation";
import { sendAutoResponseMail, sendContactMail } from "../../services/email.service";
import {EmailJSResponseStatus} from "@emailjs/browser";
import ContactDialog from "./ContactDialog.tsx";

interface ContactDialogProps {
  handleClose: () => void;
}

const ContactFormDialog = ({ handleClose }: ContactDialogProps) => {
  const { t } = useTranslation();
  const [hasBeenSubmitted, setHasBeenSubmitted] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [successDialog, setSuccessDialog] = useState<boolean>(false);

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      message: "",
    },
    validationSchema: getContactValidation(t),
    onSubmit: async (values) => {
      setHasBeenSubmitted(true);

      await sendContactMail({
        nameFrom: values.username,
        emailFrom: values.email,
        message: values.message,
      });

      const response: EmailJSResponseStatus = await sendAutoResponseMail(values.email);
      setSuccessDialog(response.status === 200);
      setOpenDialog(true);
      setHasBeenSubmitted(false);
    },
  });

  const handleCloseDialog = () => {
    setOpenDialog(false);
    formik.resetForm();
    handleClose();
  };

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm backdrop-brightness-25 z-50">
        <div className="bg-[var(--bg-card)] rounded-2xl shadow-2xl p-8 w-[60vw] relative border border-[var(--border-card)] border-opacity-20 max-h-[90vh] overflow-y-auto">
          <div className="text-center mb-6">
            <h2 className="text-3xl mb-2 font-bold text-[var(--color-primary)]">
              <i className="fa-solid fa-paper-plane mr-2"></i>
              {t("contact.titre")}
            </h2>
            <p className="text-xl text-center font-semibold">
              {t("contact.description")}
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base text-[var(--color-primary)]"><strong>{t("contact.nomLabel")}</strong></legend>
              <label className="input w-full bg-[var(--bg-card)] rounded-lg border border-[var(--border-card)] px-3 py-2">
                <i className="fa-solid fa-user text-[var(--color-primary)]"></i>
                <input
                  type="text"
                  name="username"
                  placeholder={t("contact.nomPlaceholder")}
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  className="w-full focus:outline-none bg-[var(--bg-card)] text-[var(--color-on-secondary)]"
                />
              </label>
              {formik.touched.username && formik.errors.username && (
                <div className="mt-2 px-3 py-2 rounded-lg bg-red-100 border border-red-300 text-red-700 text-base font-medium shadow-sm">
                  {formik.errors.username}
                </div>
              )}
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base text-[var(--color-primary)]">
                <strong>{t("contact.emailLabel")}</strong></legend>
              <label className="input w-full bg-[var(--bg-card)] rounded-lg border border-[var(--border-card)] px-3 py-2">
                <i className="fa-solid fa-envelope text-[var(--color-primary)]"></i>
                <input
                  type="text"
                  name="email"
                  placeholder={t("contact.emailPlaceholder")}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  className="w-full focus:outline-none bg-[var(--bg-card)] text-[var(--color-on-secondary)]"
                />
              </label>
              {formik.touched.email && formik.errors.email && (
                <div className="mt-2 px-3 py-2 rounded-lg bg-red-100 border border-red-300 text-red-700 text-base font-medium shadow-sm">
                  {formik.errors.email}
                </div>
              )}
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base text-[var(--color-primary)]">
                <strong>{t("contact.messageLabel")}</strong></legend>
              <textarea
                className="textarea h-24 w-full bg-[var(--bg-card)] rounded-lg border border-[var(--border-card)] px-3 py-2 focus:outline-none text-[var(--color-on-secondary)]"
                name="message"
                placeholder={t("contact.messagePlaceholder")}
                value={formik.values.message}
                onChange={formik.handleChange}
              />
              {formik.touched.message && formik.errors.message && (
                <div className="mt-2 px-3 py-2 rounded-lg bg-red-100 border border-red-300 text-red-700 text-base font-medium shadow-sm">
                  {formik.errors.message}
                </div>
              )}
            </fieldset>

            <div className="flex justify-between items-center mt-8">
              <button
                type="button"
                onClick={handleClose}
                className="btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-on-primary)] px-6 py-3 rounded-xl text-base shadow-md"
              >
                {t("contact.closeButtonLabel")}
              </button>
              <button
                type="submit"
                disabled={hasBeenSubmitted}
                className="btn bg-[var(--color-tertiary)] hover:bg-[var(--color-tertiary-hover)] text-[var(--color-on-primary)] px-6 py-3 rounded-xl text-base shadow-md"
              >
                {t("contact.envoyerButtonLabel")}
              </button>
            </div>
          </form>
        </div>
      </div>

      {openDialog && (
        <ContactDialog
          title={successDialog ? t("contact.dialogSuccessTitre") : t("contact.dialogErrorTitre")}
          message={successDialog ? t("contact.dialogSuccessMessage") : t("contact.dialogErrorMessage")}
          closeButtonLabel={t("contact.dialogCloseButtonLabel")}
          handleClose={handleCloseDialog}
          successMode={successDialog}
        />
      )}
    </>
  );
};

export default ContactFormDialog;