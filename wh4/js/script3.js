const btns = document.querySelector("button");
const text = document.querySelector("textarea");
const Textcount = document.getElementById("count");
btns.addEventListener("click",()=>{
    let textC = text.value.length;

    Textcount.textContent = textC;

})