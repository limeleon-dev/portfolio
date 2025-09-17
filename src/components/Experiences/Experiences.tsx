import { useTranslation } from "react-i18next";
import experiencesJsonData from "../../data/experiences.json";
import ExperienceCard from "./ExperienceCard";

const Experiences = () => {
    const { t } = useTranslation();

    return (
      <section id="experiences" className="h-screen snap-center flex flex-col bg-[var(--color-background)] pt-20">
        <div className="w-full bg-[var(--color-primary)] mb-4 mt-2">
          <div className="mx-5 px-5 py-3 mt-2">
            <h2 className="text-3xl font-bold text-[var(--color-on-primary)] mb-2">
              <i className="fa-solid fa-briefcase mr-2"></i> {t("experiences.titre")}
            </h2>
            <p className="text-xl text-[var(--color-on-primary)] font-medium">{t("experiences.sousTitre")}</p>
          </div>
        </div>
        {/*
        <div className="flex flex-wrap justify-center items-start gap-4 container mx-auto px-8 lg:px-20">
          {experiencesJsonData.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp}/>
          ))}
        </div>*/}
      </section>
    );
};

export default Experiences;