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
function ProductCate() {
  for (let i = 0; i < categories.length; i++) {
    categoryList.innerHTML += `
      <a href="#productGrid" class="cate_card" id="cateCard${i}">
        <div class="cate_img">
          <img src="${categories[i].image}" alt="${categories[i].name}">
        </div>
        <h3>${categories[i].name}</h3>
      </a>
    `;
  }

  for (let i = 0; i < categories.length; i++) {
    let cateCard = document.getElementById(`cateCard${i}`);
    cateCard.addEventListener("click", ClickCate);

    function ClickCate() {
      for (let j = 0; j < productcard.length; j++) {
        let card = document.getElementById(`productCard${j}`);
        if (productcard[j].category1 === categories[i].name) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      }
    }
  }
}
ProductCate();


let navCategories = [
  "T-Shirts",
  "Shirts",
  "Sweatshirts & Hoodies",
  "Outerwear",
  "Bottoms",
  "Jeans",
  "Innerwear",
  "Loungewear",
  "New Arrivals",
  "Best Sellers",
  "Sale",
];

function NavCate() {
  for (let i = 0; i < navCategories.length; i++) {
    let navCard = document.getElementById(`navCard${i}`);
    navCard.addEventListener("click", ClickNav);

    function ClickNav() {
      for (let j = 0; j < productcard.length; j++) {
        let card = document.getElementById(`productCard${j}`);
        if (productcard[j].category1 === navCategories[i]) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      }
    }
  }
}
NavCate();

//product card
let productcard = [
  {
    id: 1,
    name: "Zip Up Short Blouson",
    image: "images/products/product1.avif",
    price: "$69.90",
    category: "MEN, XXS-3XL",
    category1: "Outerwear",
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
    category1: "Outerwear",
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
    price: "$79.90",
    category: "MEN, XXS-3XL",
    category1: "Tshirt",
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
    price: "$79.90",
    category: "MEN, XXS-3XL",
    category1: "Tshirt",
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
  {
    id: 5,
    name: "Keith Haring UT Graphic T-Shirt | New York",
    image: "images/products/product5.avif",
    price: "$24.90",
    category: "MEN, XXS-3XL",
    category1: "T-Shirts",
    rating: "5",
    color: [
      {
        name: "white",
        image: ["images/products/product5.avif"],
        des: "Soft 100% cotton crewneck UT graphic T-shirt featuring iconic New York apple pop art by Keith Haring in a relaxed everyday fit.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$24.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 6,
    name: "Jean-Michel Basquiat UT Graphic T-Shirt | Crown",
    image: "images/products/product6.avif",
    price: "$24.90",
    category: "MEN, XXS-3XL",
    category1: "T-Shirts",
    rating: "5",
    color: [
      {
        name: "black",
        image: ["images/products/product6.avif"],
        des: "Relaxed-fit black cotton UT graphic T-shirt highlighted with Jean-Michel Basquiat's signature crown artwork printed across the back.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$24.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 7,
    name: "Keith Haring UT Graphic T-Shirt | 1984",
    image: "images/products/product7.avif",
    price: "$24.90",
    category: "MEN, XXS-3XL",
    category1: "T-Shirts",
    rating: "5",
    color: [
      {
        name: "light-blue",
        image: ["images/products/product7.avif"],
        des: "Breathable cotton UT graphic T-shirt in light blue featuring vibrant orange archival Keith Haring exhibition artwork on the back.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$24.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 8,
    name: "Jean-Michel Basquiat UT Graphic Ringer T-Shirt",
    image: "images/products/product8.avif",
    price: "$24.90",
    category: "MEN, XXS-3XL",
    category1: "T-Shirts",
    rating: "5",
    color: [
      {
        name: "light-gray",
        image: ["images/products/product8.avif"],
        des: "Vintage-inspired heather gray ringer T-shirt finished with contrast black neck and sleeve trim and bold Jean-Michel Basquiat back art.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$24.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 9,
    name: "Oxford Striped Shirt | Yellow",
    image: "images/products/product9.avif",
    price: "$39.90",
    category: "MEN, XXS-3XL",
    category1: "Shirts",
    rating: "5",
    color: [
      {
        name: "yellow",
        image: ["images/products/product9.avif"],
        des: "Classic button-down collar Oxford shirt woven in soft cotton with crisp pale-yellow vertical stripes and a single chest pocket.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$39.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 10,
    name: "Oxford Striped Shirt | Blue",
    image: "images/products/product10.avif",
    price: "$39.90",
    category: "MEN, XXS-3XL",
    category1: "Shirts",
    rating: "5",
    color: [
      {
        name: "light-blue",
        image: ["images/products/product10.avif"],
        des: "Timeless light blue striped button-down Oxford shirt tailored for effortless styling worn tucked in or layered open over a tee.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$39.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 11,
    name: "Flannel Checked Shirt | Navy",
    image: "images/products/product11.avif",
    price: "$39.90",
    category: "MEN, XXS-3XL",
    category1: "Outerwear",
    rating: "5",
    color: [
      {
        name: "navy-check",
        image: ["images/products/product11.avif"],
        des: "Soft brushed 100% cotton flannel shirt in a classic navy and white plaid check pattern, designed for comfortable standalone or layered wear.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$39.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 12,
    name: "Flannel Checked Shirt | Beige",
    image: "images/products/product12.avif",
    price: "$39.90",
    category: "MEN, XXS-3XL",
    category1: "Outerwear",
    rating: "5",
    color: [
      {
        name: "beige-check",
        image: ["images/products/product12.avif"],
        des: "Warm brushed cotton flannel shirt featuring a subtle beige and olive check pattern with a relaxed silhouette and chest pocket.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$39.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 13,
    name: "EZY Wide Jeans",
    image: "images/products/product13.avif",
    price: "$49.90",
    category: "MEN, XXS-3XL",
    category1: "Jeans",
    rating: "5",
    color: [
      {
        name: "blue",
        image: ["images/products/product13.avif"],
        des: "Authentic indigo denim appearance paired with sweatpant-like stretch and softness inside for unrestricted everyday comfort.",
        size: ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL"],
        price: "$49.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 14,
    name: "Wide Straight Jeans",
    image: "images/products/product14.avif",
    price: "$49.90",
    category: "MEN, 28-36 INCH",
    category1: "Outerwear",
    rating: "5",
    color: [
      {
        name: "dark-gray",
        image: ["images/products/product14.avif"],
        des: "100% cotton wide straight jeans in washed dark charcoal with a relaxed leg from hip to hem for a clean modern silhouette.",
        size: ["28", "29", "30", "31", "32", "33", "34", "36"],
        price: "$49.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 15,
    name: "Baggy Jeans",
    image: "images/products/product15.avif",
    price: "$49.90",
    category: "MEN, 28-36 INCH",
    category1: "Jeans",
    rating: "5",
    color: [
      {
        name: "light-blue",
        image: ["images/products/product15.avif"],
        des: "Mid-rise baggy denim jeans finished in a vintage light-blue wash for an effortless, draped streetwear-ready fit.",
        size: ["28", "29", "30", "31", "32", "33", "34", "36"],
        price: "$49.90",
        rating: "5.0",
      },
    ],
  },
  {
    id: 16,
    name: "Selvedge Regular Fit Jeans",
    image: "images/products/product16.avif",
    price: "$49.90",
    category: "MEN, 28-36 INCH",
    category1: "Jeans",
    rating: "5",
    color: [
      {
        name: "dark-indigo",
        image: ["images/products/product16.avif"],
        des: "Crafted from authentic red-line selvedge denim with a hint of stretch in a timeless straight cut that develops unique character over time.",
        size: ["28", "29", "30", "31", "32", "33", "34", "36"],
        price: "$49.90",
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
      </div id="leap">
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