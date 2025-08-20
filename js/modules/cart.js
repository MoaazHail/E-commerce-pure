
function drawBuyProduct(item) {
    if (! document.getElementById(`buyProudectItem-${item.id}`)) {
        let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;

        buyProduct.innerHTML += `
        <div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
            <span class="col-6">${item.title}</span>
            <span class="col-2" id="quantity-${item.id}">${quantity}</span>
            <span class="text-danger mins col-2" data-id="${item.id}" data-salePrice="${item.salePrice}">-</span>
            <span class="text-success pls col-2" data-id="${item.id}" data-salePrice="${item.salePrice}">+</span>
        </div>`;
        console.log(document.querySelector(`#buyProudectItem-${item.id} .mins`));
    }
}

export function addTOCartEvent(id) {
    if (localStorage.getItem("userName")) {
        let chosenItem = products.find((item) => item.id === id);
        let itemIndex = addItemStorage.findIndex((item) => item.id === id);
        if (itemIndex === -1) {
            drawBuyProduct(chosenItem);

            addItemStorage = [...addItemStorage, chosenItem];
            localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

            let quantity = localStorage.getItem(`quantity-${chosenItem.id}`) ? +(localStorage.getItem(`quantity-${chosenItem.id}`)) : 1;

            total += (+chosenItem.salePrice) * quantity;
            totalPrice.innerHTML = total +" EGP";
            localStorage.setItem("totalPrice", JSON.stringify(total));

            document.getElementById(`add-btn-${id}`).style.display = "none";
            document.getElementById(`remove-btn-${id}`).style.display = "inline-block";

            if (addItemStorage.length != 0) {
                badge.style.display = "block";
                badge.innerHTML = addItemStorage.length;
            }
        } else {
            badge.style.display = "none";
        }
    } else {
        window.location = "login.html";
    }
}
