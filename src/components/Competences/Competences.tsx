import {useTranslation} from "react-i18next";
import CompetenceCard from "./CompetenceCard";
import competencesJsonData from "../../data/competences.json";

const Competences = () => {
  const {t} = useTranslation()
  return (
    <section id="competences" className="min-h-screen snap-center flex flex-col bg-[var(--color-background)]">
      {/* Banner */}
      <div className="w-full bg-[var(--color-primary)] mb-4 mt-2">
        <div className="mx-5 px-5 py-3 mt-2">
          <h2 className="text-3xl font-bold text-[var(--color-on-primary)] mb-2">
            <i className="fa-solid fa-code mr-2"></i> {t("competences.titre")}
          </h2>
          <p className="text-xl font-medium text-[var(--color-on-primary)]">{t("competences.sousTitre")}</p>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-grow flex justify-center w-full px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 w-full">
          {competencesJsonData.map((competence, index) => (
            <CompetenceCard key={index} competence={competence}/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competences;