export function logOut() {
 localStorage.clear();
    setTimeout(() => {
        window.location = "index.html"
    }, 500);

}