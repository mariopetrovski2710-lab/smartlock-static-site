const grid = document.querySelector("#catalog-grid");
const search = document.querySelector("#product-search");
const emptyMessage = document.querySelector("#empty-results");
const heroImage = document.querySelector("#hero-image");
const year = document.querySelector("#current-year");

if (year) year.textContent = new Date().getFullYear();
if (heroImage) imageWithFallback(heroImage);

function formatPrice(price) {
  return new Intl.NumberFormat("mk-MK", {
    style: "currency",
    currency: "MKD",
    maximumFractionDigits: 0
  }).format(price);
}

function imageWithFallback(image) {
  image.addEventListener("error", () => {
    image.src = "./assets/placeholder.svg";
  }, { once: true });
}

function createCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const imageLink = document.createElement("a");
  imageLink.className = "product-card-image";
  imageLink.href = `./product.html?handle=${encodeURIComponent(product.handle)}`;
  imageLink.setAttribute("aria-label", `Погледнете детали за ${product.title}`);

  const image = document.createElement("img");
  image.alt = product.images[0]?.alt || product.title;
  image.loading = "lazy";
  image.decoding = "async";
  imageWithFallback(image);
  image.src = product.images[0]?.src || "./assets/placeholder.svg";
  imageLink.append(image);

  const info = document.createElement("div");
  info.className = "product-card-info";
  const title = document.createElement("h3");
  title.textContent = product.title;
  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);
  const detail = document.createElement("a");
  detail.className = "product-link";
  detail.href = imageLink.href;
  detail.textContent = "Погледнете детали →";
  info.append(title, price, detail);
  article.append(imageLink, info);
  article.dataset.search = `${product.title} ${product.description}`.toLocaleLowerCase("mk");
  return article;
}

fetch("./assets/products.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Products request failed: ${response.status}`);
    return response.json();
  })
  .then((products) => {
    if (!Array.isArray(products) || products.length === 0) throw new Error("No products were provided.");
    if (heroImage && products[0].images[0]) {
      heroImage.src = products[0].images[0].src;
    }

    const cards = products.map(createCard);
    grid.replaceChildren(...cards);
    search?.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase("mk");
      let visible = 0;
      for (const card of cards) {
        const matches = card.dataset.search.includes(query);
        card.hidden = !matches;
        if (matches) visible += 1;
      }
      emptyMessage.hidden = visible !== 0;
    });
  })
  .catch((error) => {
    console.error("Could not load catalog data.", error);
    grid.replaceChildren();
    const message = document.createElement("p");
    message.className = "loading-message";
    message.textContent = "Каталогот моментално не може да се вчита. Обидете се повторно подоцна.";
    grid.append(message);
  });
