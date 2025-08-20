let noInternet = document.querySelector('.noInternet');

// Function to handle the online state.
export function handleOnline() {
  noInternet.style.display = 'none';
}

// Function to handle the offline state.
export function handleOffline() {
  noInternet.style.display = 'block';
}

window.addEventListener("load", () => {
  if (window.navigator.onLine) {
    handleOnline();
  } else {
    handleOffline();
  }
});

window.addEventListener("online", handleOnline);

window.addEventListener("offline", handleOffline);