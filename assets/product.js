const container = document.querySelector("#product-details");
const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();

function formatPrice(price) {
  return new Intl.NumberFormat("mk-MK", {
    style: "currency",
    currency: "MKD",
    maximumFractionDigits: 0
  }).format(price);
}

function useFallback(image) {
  image.addEventListener("error", () => {
    image.src = "./assets/placeholder.svg";
  }, { once: true });
}

function renderProduct(product) {
  document.title = `${product.title} — SmartLock.mk`;
  document.querySelector('meta[name="description"]').content =
    `${product.title} — паметна брава од SmartLock.mk.`;

  const gallery = document.createElement("div");
  gallery.className = "product-gallery";
  const mainFrame = document.createElement("div");
  mainFrame.className = "gallery-main";
  const mainImage = document.createElement("img");
  mainImage.alt = product.images[0]?.alt || product.title;
  mainImage.decoding = "async";
  useFallback(mainImage);
  mainImage.src = product.images[0]?.src || "./assets/placeholder.svg";
  mainFrame.append(mainImage);
  gallery.append(mainFrame);

  if (product.images.length > 1) {
    const thumbs = document.createElement("div");
    thumbs.className = "gallery-thumbs";
    thumbs.setAttribute("aria-label", "Фотографии на производот");
    product.images.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "gallery-thumb";
      button.type = "button";
      button.setAttribute("aria-label", `Фотографија ${index + 1}`);
      button.setAttribute("aria-current", index === 0 ? "true" : "false");
      const thumb = document.createElement("img");
      thumb.alt = "";
      thumb.loading = "lazy";
      useFallback(thumb);
      thumb.src = item.src;
      button.append(thumb);
      button.addEventListener("click", () => {
        mainImage.src = item.src;
        mainImage.alt = item.alt || product.title;
        thumbs.querySelectorAll("button").forEach((el) => el.setAttribute("aria-current", "false"));
        button.setAttribute("aria-current", "true");
      });
      thumbs.append(button);
    });
    gallery.append(thumbs);
  }

  const copy = document.createElement("div");
  copy.className = "product-detail-copy";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "SMARTLOCK.MK · ПАМЕТНА БРАВА";
  const title = document.createElement("h1");
  title.textContent = product.title;
  const price = document.createElement("p");
  price.className = "detail-price";
  price.textContent = formatPrice(product.price);
  copy.append(eyebrow, title, price);

  if (product.colors.length) {
    const colors = document.createElement("p");
    colors.className = "detail-colors";
    colors.textContent = `Боја: ${product.colors.join(", ")}`;
    copy.append(colors);
  }

  const description = document.createElement("div");
  description.className = "detail-description";
  for (const line of product.description.split("\n").filter(Boolean)) {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    description.append(paragraph);
  }
  copy.append(description);

  const contact = document.createElement("a");
  contact.className = "button button-dark detail-contact";
  contact.href = `mailto:smartlockmkd@gmail.com?subject=${encodeURIComponent(`Прашање за ${product.title}`)}`;
  contact.textContent = "Прашајте за моделот";
  copy.append(contact);

  container.replaceChildren(gallery, copy);
}

fetch("./assets/products.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Products request failed: ${response.status}`);
    return response.json();
  })
  .then((products) => {
    const handle = new URLSearchParams(window.location.search).get("handle");
    const product = products.find((item) => item.handle === handle);
    if (!product) {
      container.textContent = "Овој производ не е пронајден.";
      return;
    }
    renderProduct(product);
  })
  .catch((error) => {
    console.error("Could not load product data.", error);
    container.textContent = "Производот моментално не може да се вчита.";
  });
