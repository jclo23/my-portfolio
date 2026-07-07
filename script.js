const observer = new IntersectionObserver((entries)=> {
    entries.forEach(entry=> {
        if(entry.isIntersecting) {
            entry.target.style.opacity=1;
            entry.target.style.transform="translateY(0px)";
        }
    });
});

document.querySelectorAll(".card,.about-text").forEach(el=> {
    el.style.opacity=0;
    el.style.transform="translateY(50px)";
    el.style.transition="1s";
    observer.observe(el);
});

const cards=document.querySelectorAll(".fav-card");
const title=document.getElementById("favTitle");
const type=document.getElementById("favType");
const desc=document.getElementById("favDesc");

cards.forEach(card=> {
    card.addEventListener("click",()=> {
        cards.forEach(c=>c.classList.remove("active"));
        card.classList.add("active");
        title.innerText=card.dataset.title;
        type.innerText=card.dataset.type;
        desc.innerText=card.dataset.desc;   
    });
});