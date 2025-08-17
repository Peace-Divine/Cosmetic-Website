const menu = document.getElementById("menu");

function showSidebar(){
    menu.style.display = "flex"
}

function hideSidebar(){
    menu.style.display = "none"
}

let scrollContainer = document.querySelector(".gallery");
    let leftArrow = document.getElementById("left-arrow");
    let rightArrow = document.getElementById("right-arrow");

// scrollContainer.addEventListener("wheel", (event) => {
//     event.preventDefault();
//     scrollContainer.scrollLeft += event.deltaY;
//     scrollContainer.style.scrollBehavior = "auto";
// })

rightArrow.addEventListener("click", () => {
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft += 300;
})
leftArrow.addEventListener("click", () => {
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft -= 300;
})