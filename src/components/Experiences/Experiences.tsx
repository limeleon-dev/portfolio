import { useState } from "react";
import { useTranslation } from "react-i18next";
import experiencesJsonData from "../../data/experiences.json";
import ExperienceCard from "./ExperienceCard";
import ExperienceDialog from "./ExperienceDialog";

const Experiences = () => {
  const { t } = useTranslation();
  const [selectedExperience, setSelectedExperience] = useState<(typeof experiencesJsonData)[0] | null>(null);

  const handleCardClick = (exp: (typeof experiencesJsonData)[0]) => {
    setSelectedExperience(exp);
  };

  const handleCloseDialog = () => {
    setSelectedExperience(null);
  };

  return (
    <section id="experiences"
             className="min-h-screen snap-center flex flex-col bg-[var(--color-background)] pb-12">
      <div className="w-full bg-[var(--color-primary)] mb-4 mt-2">
        <div className="mx-5 px-5 py-3 mt-2">
          <h2 className="text-3xl font-bold text-[var(--color-on-primary)] mb-2">
            <i className="fa-solid fa-briefcase mr-2"></i> {t("experiences.titre")}
          </h2>
          <p className="text-xl text-[var(--color-on-primary)] font-medium">{t("experiences.sousTitre")}</p>
        </div>
      </div>

      <div className="flex-grow flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full px-8">
          {experiencesJsonData.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} onClick={() => handleCardClick(exp)}/>
          ))}
        </div>
      </div>

      {selectedExperience && (
        <ExperienceDialog exp={selectedExperience} handleClose={handleCloseDialog}/>
      )}
    </section>
  );
};

export default Experiences;