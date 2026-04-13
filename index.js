const baseWidth = 1920;
const baseHeight = 1080;

document.addEventListener("DOMContentLoaded", () => {
    const base = document.getElementById("base");

    const update = () => {
        const scale = Math.min(
            window.innerWidth / baseWidth,
            window.innerHeight / baseHeight
        );

        base.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    window.addEventListener("resize", update);

    base.style.width = baseWidth + "px";
    base.style.height = baseHeight + "px";

    base.style.position = "absolute";
    base.style.top = "50%";
    base.style.left = "50%";
    base.style.transformOrigin = "center center";
    update();
});