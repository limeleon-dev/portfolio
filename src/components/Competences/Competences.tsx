import competencesJsonData from "../../data/competences.json";
import CompetenceCard from "./CompetenceCard";
import {useTranslation} from "react-i18next";

const Competences = () => {
  const {t} = useTranslation()
  return (
    <section id="competences" className="h-screen snap-center flex flex-col bg-[var(--color-background)] pt-20">
      <div className="w-full bg-[var(--color-primary)] mb-4 mt-2">
        <div className="mx-5 px-5 py-3 mt-2">
          <h2 className="text-3xl font-bold text-[var(--color-on-primary)] mb-2">
            <i className="fa-solid fa-code mr-2"></i> {t("competences.titre")}
          </h2>
          <p className="text-xl text-[var(--color-on-primary)] font-medium">{t("competences.sousTitre")}</p>
        </div>
      </div>
      <div className="flex-grow flex items-center justify-center lg:py-16 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-6 grid-rows-3 auto-rows-fr gap-3 w-full">
          {competencesJsonData.map((competence, index) => (
            <CompetenceCard key={index} competence={competence} index={index}/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competences;