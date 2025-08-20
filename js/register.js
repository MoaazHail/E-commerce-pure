import { Register } from "./modules/register";

let userName = document.querySelector("#userName")
let registerBtn = document.querySelector("#signUP")

window.onload = function() {
    userName.focus();
};
  registerBtn.addEventListener("click", Register)