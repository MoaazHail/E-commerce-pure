let password = document.querySelector("#password")
let email = document.querySelector("#email")

export function Register (e){
    e.preventDefault();
    if (userName.value === "" || password.value === "" || email.value === "") {
         alert("please Fill The Empty")        
    } else {
        localStorage.setItem("userName" , userName.value);
        localStorage.setItem("password" , password.value);
        localStorage.setItem("email" , email.value);

        setTimeout(() => {
            window.location = "login.html"
        }, 500);
    }  
}