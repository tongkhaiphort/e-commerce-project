const navbar = document.querySelector(".navbar");

if (navbar) {
    const updateNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
}

let categories = [
    { 
        name: "Outerwear", 
        image: "images/outerwear.avif" },
    { 
        name: "T-Shirts", 
        image: "images/t-shirt.avif" },
    { 
        name: "Sweatshirts & Hoodies", 
        image: "images/hoodies.avif" },
    { 
        name: "Shirts", 
        image: "images/shirt.avif" },
    { 
        name: "Bottoms", 
        image: "images/bottoms.avif" },
    { 
        name: "Jeans", 
        image: "images/jeans.avif" },
    { 
        name: "Innerwear", 
        image: "images/innerwear.png" },
    { 
        name: "Loungewear", 
        image: "images/loung.png" },
    { 
        name: "Accessories", 
        image: "images/acc.avif" },
    { 
        name: "New Arrivals", 
        image: "images/new.png" },
    { 
        name: "Best Sellers", 
        image: "images/best.png" },
    { 
        name: "Sale", 
        image: "images/sale.png" 
    }
];
let categoryList = document.getElementById('categoryList');
function ProductCate(){
    for(let i=0; i < categories.length;i++){
        categoryList.innerHTML += `
            <a href="#" class="cate_card">
                    <div class="cate_img">
                        <img src="${categories[i].image}" alt="Outerwear">
                    </div>
                    <h3>${categories[i].name}</h3>
                </a>
        `
    }
}
ProductCate();

