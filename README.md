# SmartLock.mk static catalog

This is a static, GitHub Pages-compatible product catalog. It has no shopping cart, checkout, payment processing, customer accounts, or server-side code. Visitors can browse products and contact SmartLock.mk directly.

## Publish with GitHub Pages

1. Create a **public** GitHub repository and upload the contents of this folder to its root.
2. In the repository, open **Settings → Pages** and publish from the `main` branch, `/ (root)`.
3. Keep `CNAME` containing `smartlock.mk`, and set `smartlock.mk` as the custom domain in Pages.
4. At MKhost, point the apex (`@`) A records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`). Set `www` as a CNAME to `mariopetrovski2710-lab.github.io`.
5. After GitHub Pages verifies the domain, enable **Enforce HTTPS**. Do not change email-related DNS records such as MX.

Do not change the live DNS records or cancel Shopify until the GitHub Pages site and domain have been tested.

## Product data and images

`assets/products.json` contains only public catalog fields; it deliberately excludes Shopify inventory, cost, barcode, and other operational columns. Product images currently use their public Shopify CDN URLs because the images were not included in the theme ZIP and could not be downloaded during preparation. Test every image before canceling Shopify; for a fully self-contained site, download the images to `assets/products/` and update their `src` values in `assets/products.json`.

Prices are formatted as Macedonian denars (MKD) based on the store location. Confirm this matches your Shopify storefront before publishing.
