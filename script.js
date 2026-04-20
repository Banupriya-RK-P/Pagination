const slider = document.getElementById("slider");
const cards = document.querySelectorAll(".course_card");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const dotsContainer = document.getElementById("dot_container");

function getCardsPerPage() {
    if (window.innerWidth <= 576) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}


let index = 0;
const cardsperpage =  getCardsPerPage();
const totalpages = Math.ceil(cards.length/cardsperpage)

function createDots() {
    dotsContainer.innerHTML = "";

for (let i = 0; i < totalpages; i++) {
    const dot = document.createElement("span")
    dot.classList.add("dot")
    if(i==index) dot.classList.add("active")
     dot.addEventListener("click", () => {
    index = i;
    updateSlider();
});
        dotsContainer.appendChild(dot)
}
}

function updateSlider() {
    index = Math.max(0, Math.min(index, totalpages - 1));
    slider.style.transform = `translateX(-${index * 100}%)`;
     document.querySelectorAll(".dot").forEach(dot => dot.classList.remove("active"));
    document.querySelectorAll(".dot")[index].classList.add("active");
}

next.addEventListener("click",()=>{
     if(index < totalpages-1){
        index++
        updateSlider()
     }
    
})


prev.addEventListener("click",()=>{
     if(index > 0){
        index-- 
        updateSlider()
     }
})

// ✅ INITIAL CALL
createDots();
updateSlider();


window.addEventListener("resize", () => {
    cardsPerPage = window.innerWidth <= 768 ? 1 : 2;
    totalPages = Math.ceil(cards.length / cardsPerPage);
    index = 0;              // reset to first page
    createDots();           // recreate dots
    updateSlider();         // move slider
});

