const iris = document.querySelector(".iris");
const maxMove = 4; 

function moveEye() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
        ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
        : 0.5;

    const y = (progress * 2 - 1) * maxMove;
    iris.style.transform = `translateY(${y}%)`;
}

window.addEventListener("scroll", moveEye);
window.addEventListener("resize", moveEye);
moveEye(); 
