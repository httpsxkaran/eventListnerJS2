let form = document.querySelector("form");
let input = document.querySelectorAll("input");
// let cart = document.querySelector("#cart");
let card = document.querySelectorAll("#card")
card[0].style.display = "none";
form.addEventListener("submit",function(val){
    val.preventDefault();
    card[0].style.display = "block";
    card[0].setAttribute("src", input[0].value )   
})