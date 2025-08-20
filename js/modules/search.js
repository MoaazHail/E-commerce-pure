// Not Updating

// search
let search = document.getElementById('search');
let searchOption = document.getElementById('searchOption');
// let searchCategory = document.getElementById('title');
let modeSearch = 'title';


searchOption.addEventListener('change', function () {
    let selectedValue = this.value;

    if (selectedValue === "searchTittle") {
        modeSearch = 'title';
        console.log(searchOption.value);
    } else if (selectedValue === "searchCategory") {
        modeSearch = 'category';
        console.log(searchOption.value);
    }

    search.placeholder = `search by ${modeSearch}`;
    search.focus();
    search.value = '';
    drawData();
});


// -----
function searchData(value) {
    let filteredProducts = products.filter((item) => {
        if (modeSearch === 'title') {
            return item.title.toLowerCase().includes(value.toLowerCase());
        } else if (modeSearch === 'category') {
            return item.category.toLowerCase().includes(value.toLowerCase());
        }
    });
    let pro = filteredProducts.map((item) => {

        let isFavorite = checkFavorite(item.id);

        let heartIconClass = isFavorite ? "fas" : "far";
        let heightImage;
        switch (item.category) {
            case 'phone':
                heightImage = '330px';
                break;

            case 'smart watch':
                heightImage = '240px';
                break;
            default:
                heightImage = '200px';
                break;
        }


        return `
            <div class="product-item col-4 mb-4 p-4">
                <div class="card border border-info pt-3">
                    <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category :${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
                    <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;

    });


    allProducts.innerHTML = pro.join('');
}