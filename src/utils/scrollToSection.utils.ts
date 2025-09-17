export const scrollToSection = (sectionId: string, offset = 0) => {
    const section = document.getElementById(sectionId);
    const scrollContainer = document.querySelector(".h-screen.overflow-y-scroll");
    const navbar = document.querySelector(".navbar");

    if (section && scrollContainer && navbar) {
        const navbarHeight = navbar.getBoundingClientRect().height;
        const sectionPosition = section.offsetTop;
        const y = sectionPosition - navbarHeight - offset;

        scrollContainer.scrollTo({
            top: y,
            behavior: "smooth"
        });
    }
};