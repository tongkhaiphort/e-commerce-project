const navbar = document.querySelector(".navbar");

// 1. Check if the navbar exists on the page
if (navbar) {

  // 2. Create a regular function to check how far the user scrolled
  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // 3. Run it once right away when the page loads
  updateNavbar();

  // 4. Run it again every time the user scrolls
  window.addEventListener("scroll", updateNavbar);
}

// category Product
let categories = [
  {
    name: "Outerwear",
    image: "images/outerwear.avif",
  },
  {
    name: "T-Shirts",
    image: "images/t-shirt.avif",
  },
  {
    name: "Sweatshirts & Hoodies",
    image: "images/hoodies.avif",
  },
  {
    name: "Shirts",
    image: "images/shirt.avif",
  },
  {
    name: "Bottoms",
    image: "images/bottoms.avif",
  },
  {
    name: "Jeans",
    image: "images/jeans.avif",
  },
  {
    name: "Innerwear",
    image: "images/innerwear.png",
  },
  {
    name: "Loungewear",
    image: "images/loung.png",
  },
  {
    name: "Accessories",
    image: "images/acc.avif",
  },
  {
    name: "New Arrivals",
    image: "images/new.png",
  },
  {
    name: "Best Sellers",
    image: "images/best.png",
  },
  {
    name: "Sale",
    image: "images/sale.png",
  },
];
let categoryList = document.getElementById("categoryList");
function ProductCate() {
  for (let i = 0; i < categories.length; i++) {
    categoryList.innerHTML += `
            <a href="#" class="cate_card">
                    <div class="cate_img">
                        <img src="${categories[i].image}" alt="${categories[i].name}">
                    </div>
                    <h3>${categories[i].name}</h3>
                </a>
        `;
  }
}
ProductCate();
//product card
let productcard = [
  {
    id: 1,
    name: "Zip Up Short Blouson",
    image: "images/products/product1.avif",
    price: "$69.90",
    category: "MEN, XXS-3XL",
    rating: "5",
    color: [
      {
        name: "beige",
        image: [
          "images/products/product1.avif",
          "images/products/productdetall/deta01.avif",
          "images/products/productdetall/deta02.avif",
          "images/products/productdetall/deta03.avif",
        ],
        des: "Clean-cut short blouson crafted from durable cotton-blend twill for everyday comfort. Designed with a structured collar, smooth front zip, and relaxed fit suitable for casual layering in any season.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$69.90",
        rating: "5.0",
      },
      {
        name: "off-white",
        image: [
          "images/products/productdetall/deta01.avif",
          "images/products/product1.avif",
          "images/products/productdetall/deta02.avif",
          "images/products/productdetall/deta03.avif",
        ],
        des: "Clean-cut short blouson crafted from durable cotton-blend twill for everyday comfort. Designed with a structured collar, smooth front zip, and relaxed fit suitable for casual layering in any season.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$69.90",
        rating: "5.0",
      },
      {
        name: "navy",
        image: [
          "images/products/productdetall/deta02.avif",
          "images/products/product1.avif",
          "images/products/productdetall/deta01.avif",
          "images/products/productdetall/deta03.avif",
        ],
        des: "Clean-cut short blouson crafted from durable cotton-blend twill for everyday comfort. Designed with a structured collar, smooth front zip, and relaxed fit suitable for casual layering in any season.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$69.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 2,
    name: "Harrington Jacket | Pattern",
    image: "images/products/product2.avif",
    price: "$89.90",
    category: "MEN, XXS-3XL",
    rating: "5",
    color: [
      {
        name: "blue-gray",
        image: [
          "images/products/product2.avif",
          "images/products/productdetall/detb01.avif",
          "images/products/productdetall/detb02.avif",
          "images/products/productdetall/detb03.avif",
        ],
        des: "Classic Harrington silhouette updated with a subtle textured check pattern, ribbed hem and cuffs, and a versatile stand collar.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$89.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 3,
    name: "BLOCKTECH Parka",
    image: "images/products/product3.avif",
    category: "MEN, XXS-3XL",
    price: "$79.90",
    rating: "5",
    color: [
      {
        name: "gray",
        image: [
          "images/products/product3.avif",
          "images/products/productdetall/detc01.avif",
          "images/products/productdetall/detc02.avif",
          "images/products/productdetall/detc03.avif",
        ],
        des: "Windproof and water-repellent BLOCKTECH parka engineered with breathable 3-layer fabric and seam-sealed protection for unpredictable weather.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
      {
        name: "black",
        image: [
          "images/products/productdetall/detc04.avif",
          "images/products/productdetall/detc01.avif",
          "images/products/productdetall/detc02.avif",
          "images/products/productdetall/detc03.avif",
        ],
        des: "Windproof and water-repellent BLOCKTECH parka engineered with breathable 3-layer fabric and seam-sealed protection for unpredictable weather.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
      {
        name: "olive-green",
        image: [
          "images/products/productdetall/detc05.avif",
          "images/products/productdetall/detc01.avif",
          "images/products/productdetall/detc02.avif",
          "images/products/productdetall/detc03.avif",
        ],
        des: "Windproof and water-repellent BLOCKTECH parka engineered with breathable 3-layer fabric and seam-sealed protection for unpredictable weather.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 4,
    name: "Comfort Jacket",
    image: "images/products/product4.avif",
    category: "MEN, XXS-3XL",
    price: "$79.90",
    rating: "5",
    color: [
      {
        name: "black",
        image: [
          "images/products/product4.avif",
          "images/products/productdetall/detd01.avif",
          "images/products/productdetall/detd02.avif",
          "images/products/productdetall/detd03.avif",
        ],
        des: "Tailored-look comfort jacket cut from lightweight stretch jersey fabric so it moves effortlessly from workdays to casual evenings.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
      {
        name: "gray",
        image: [
          "images/products/productdetall/detd04.avif",
          "images/products/productdetall/detd01.avif",
          "images/products/productdetall/detd02.avif",
          "images/products/productdetall/detd03.avif",
        ],
        des: "Tailored-look comfort jacket cut from lightweight stretch jersey fabric so it moves effortlessly from workdays to casual evenings.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
      {
        name: "navy",
        image: [
          "images/products/productdetall/detd05.avif",
          "images/products/productdetall/detd01.avif",
          "images/products/productdetall/detd02.avif",
          "images/products/productdetall/detd03.avif",
        ],
        des: "Tailored-look comfort jacket cut from lightweight stretch jersey fabric so it moves effortlessly from workdays to casual evenings.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$79.90",
        rating: "5.0",
      },
    ],
  },
];
//product card
let productGrid = document.getElementById("productGrid");
function ProductCard() {
 
  for (let i = 0; i < productcard.length; i++) {
    productGrid.innerHTML += `
      <div class="product-card" id="productCard${i}">
        <div class="product-image">
          <img src="${productcard[i].image}" alt="${productcard[i].name}">

          <button type="button" class="arrow arrow-left">
            <i class="fa-solid fa-chevron-left"></i>
          </button>

          <button type="button" class="arrow arrow-right">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
        <div class="product-info">
          <p class="product-category">${productcard[i].category}</p>
          <h3>${productcard[i].name}</h3>
          <h2>${productcard[i].price}</h2>
          <p class="new">New</p>
          <div class="rating">
            <i class="fa-solid fa-star"></i>
            ${productcard[i].rating}
          </div>
        </div>
      </div>
    `;
  }

  for (let i = 0; i < productcard.length; i++) {
    let card = document.getElementById(`productCard${i}`);
    card.addEventListener("click", Clickbtn);
    function Clickbtn() {
      window.location.href = `productdetail.html?id=${productcard[i].id}`;
    }
  }
}
ProductCard();

//product detail
//get all product
function ProductDetail() {
  let detailImage = document.getElementById("detailImage");
  let mainImages = document.getElementById("mainImages");
  let title = document.getElementById("titleDetail");
  let price = document.getElementById("priceDetail");
  let des = document.getElementById("desDetail");
  let rating = document.getElementById("ratingDetail");
  let color = document.getElementById("colorDetail");
  let size = document.getElementById("sizeDetail");

  //i will update
}
ProductDetail();