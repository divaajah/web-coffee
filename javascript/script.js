const bagian = document.querySelectorAll("main section");
const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pengintai = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (satu) {
        if (satu.isIntersecting) {
            satu.target.animate (
                [
                    {opacity: 0, transform: "translateY(40px)"},
                    {opacity: 1, transform: "translateY(0)"}
                ],
                {duration: 800, easing: "ease-out" }
            );
            pengintai.unobserve(satu.gerak);
        }
    });
});


if  (!kurangiGerak) {
        bagian.forEach(function (section) {
            pengintai.observe(section);
    });
}

const tombolAnimasi = document.querySelectorAll("button[data-filter]");
const kartuMenu = document.querySelectorAll("#menu article");

tombolAnimasi.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        if (kurangiGerak) return;

        kartuMenu.forEach(function (kartu) {
            kartu.animate(
                [
                    {opacity: 0, transform: "scale(0.8)"},
                    {opacity: 1, transform: "scale(1)"},
                ],
                {duration: 400, easing: "ease-out"}
            );
        });
    });
});