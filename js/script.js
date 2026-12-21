/* MENÚ DE NAVEGACIÓN RESPONSIVE */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

/* FILTROS DE PROYECTOS */

document.querySelectorAll(".filter-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(b => {

            b.classList.remove("active");
        });

        btn.classList.add("active");

        const filter = btn.dataset.filter;

        document.querySelectorAll(".project-card").forEach(card => {

            card.classList.toggle(
                "hidden",
                filter !== "all" &&
                card.dataset.category !== filter
            );
        });
    });
});