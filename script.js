
const products = [
  {
    name: "Elegant Fashion Dress",
    category: "Fashion",
    price: 2999,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
    retailer: "Zara",
    link: "https://www.zara.com/in/"
  },
  {
    name: "Luxury Beauty Serum",
    category: "Beauty",
    price: 1499,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    retailer: "Nykaa",
    link: "https://www.nykaa.com/"
  },
  {
    name: "Designer Handbag",
    category: "Accessories",
    price: 3999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    retailer: "Charles & Keith",
    link: "https://www.charleskeith.com/in"
  },
  {
    name: "Luxury Home Decor",
    category: "Home Decor",
    price: 1999,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
    retailer: "IKEA",
    link: "https://www.ikea.com/in/en/"
  },
  {
    name: "Minimal Watch",
    category: "Lifestyle",
    price: 4999,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    retailer: "Fossil",
    link: "https://www.fossil.com/en-in/"
  }
];

let wishlist = JSON.parse(
  localStorage.getItem("khushiraWishlist") || "[]"
);

function renderProducts() {
  const search = document.getElementById("search")
    .value.toLowerCase();

  const category = document.getElementById("category").value;

  const filtered = products.filter(product => {
    return (
      product.name.toLowerCase().includes(search) &&
      (category === "All" || product.category === category)
    );
  });

  document.getElementById("product-list").innerHTML =
    filtered.map((product) => {
      const index = products.indexOf(product);
      const saved = wishlist.includes(index);

      return `
        <div class="product">
          <img src="${product.image}" alt="${product.name}">

          <h3>${product.name}</h3>

          <p>${product.category}</p>

          <p>₹${product.price.toLocaleString("en-IN")}</p>

          <button onclick="toggleWishlist(${index})">
            ${saved ? "♥ Saved" : "♡ Wishlist"}
          </button>

          <a href="${product.link}"
             target="_blank"
             rel="noopener noreferrer">
            <button>Shop at ${product.retailer} ↗</button>
          </a>
        </div>
      `;
    }).join("");

  if (filtered.length === 0) {
    document.getElementById("product-list").innerHTML =
      "<p>No products found.</p>";
  }
}

function toggleWishlist(index) {
  if (wishlist.includes(index)) {
    wishlist = wishlist.filter(item => item !== index);
  } else {
    wishlist.push(index);
  }

  localStorage.setItem(
    "khushiraWishlist",
    JSON.stringify(wishlist)
  );

  document.getElementById("count").textContent =
    wishlist.length;

  renderProducts();
}

function showWishlist() {
  if (wishlist.length === 0) {
    alert("Your wishlist is empty!");
    return;
  }

  const savedProducts = wishlist.map(
    index => products[index].name
  );

  alert("Your Wishlist:\n\n" + savedProducts.join("\n"));
}

document.getElementById("search").addEventListener(
  "input",
  renderProducts
);

document.getElementById("count").textContent =
  wishlist.length;

renderProducts();
