import { useTranslation } from "react-i18next";
import FormationCard from "./FormationCard.tsx";
import formationsJsonData from "../../data/formations.json";
import {useState} from "react";
import FormationDialog from "./FormationDialog.tsx";

const Formations = () => {
  const { t } = useTranslation();
  const [selectedFormation, setSelectedFormation] = useState<(typeof formationsJsonData)[0] | null>(null);

  const handleCardClick = (formation: (typeof formationsJsonData)[0]) => {
    setSelectedFormation(formation);
  }

  const handleCloseDialog = () => {
    setSelectedFormation(null);
  };

  return (
    <section id="formations" className="min-h-screen snap-center flex flex-col bg-[var(--color-background)]">
      {/* Banner */}
      <div className="w-full bg-[var(--color-primary)] mb-4 mt-2">
        <div className="mx-5 px-5 py-3 mt-2">
          <h2 className="text-3xl font-bold text-[var(--color-on-primary)] mb-2">
            <i className="fa-solid fa-graduation-cap mr-2"></i> {t("formations.titre")}
          </h2>
          <p className="text-xl text-[var(--color-on-primary)] font-medium">{t("formations.sousTitre")}</p>
        </div>
      </div>

      {/* Stepper Container */}
      <div className="flex-grow flex justify-center w-full px-8">
        <ul className="steps steps-vertical w-full flex-grow">
          {formationsJsonData.slice().reverse().map((formation, index) => (
            <FormationCard  key={index} formation={formation} onClick={() => handleCardClick(formation)} />
          ))}
        </ul>
      </div>

      {/* Dialog */}
      {selectedFormation && (
        <FormationDialog formation={selectedFormation} handleClose={handleCloseDialog} />
      )}
    </section>
  );
};

export default Formations;
