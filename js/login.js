import { Login } from "./modules/login";

let userName = document.querySelector("#userName")
let signInBtn = document.querySelector("#signIn");
window.onload = function() {
    userName.focus();
  };
signInBtn.addEventListener("click", Login)