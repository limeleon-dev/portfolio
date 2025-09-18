interface ContactDialogProps {
  title: string;
  message: string;
  closeButtonLabel: string;
  handleClose: () => void;
  successMode: boolean;
}

const ContactDialog = (props: ContactDialogProps) => {
  const { title, message, closeButtonLabel, handleClose, successMode } = props;
  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm backdrop-brightness-25 z-50">
        <div
          className="bg-[var(--bg-card)] rounded-2xl shadow-2xl p-8 w-[500px] max-w-[90vw] text-center border border-[var(--border-card)] border-opacity-20">
          {successMode && (<i className="fa-solid fa-circle-check text-5xl mb-6 text-green-700"></i>)}
          {!successMode && (<i className="fa-solid fa-circle-exclamation text-5xl mb-6 text-red-700"></i>)}
          <h2 className="text-2xl text-[var(--color-primary)] font-bold mb-4">{title}</h2>
          <p className="text-base text-[var(--color-on-background)] mb-8">{message}</p>
          <div className="flex justify-center mt-8">
            <button
              className="btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-on-primary)] px-6 py-3 rounded-xl text-base"
              onClick={handleClose}
            >
              {closeButtonLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactDialog;
