# Gaba Silk Store website

A simple, responsive starter storefront. It includes product categories, search, a shopping bag, WhatsApp order message generation and a UPI payment intent.

## Files
- `index.html` - page content
- `style.css` - design and responsive layout
- `script.js` - products, cart and order settings
- `images/` - put your product photos here

## IMPORTANT: Set your details before publishing
Open `script.js` in a text editor and change:
1. `STORE_WHATSAPP = "918168377466"` to your WhatsApp number in international format, with 91 and no + or spaces. Example: `919876543210`.
2. `STORE_UPI_ID = "yourupi@bank"` to your verified UPI ID.
3. Edit the `PRODUCTS` list. Replace sample names, descriptions and prices with your real products.

Prices and products currently in the file are DEMO content only. Replace before making the website public.

## Add product photos
1. Put photo files in the `images` folder.
2. In `script.js`, set each product's `image` field to a relative path, e.g. `image:"images/blue-suit.jpg"`.
3. Use clear photos you own or have permission to use. Keep file names simple (lowercase, hyphens, no spaces).

## Test on your computer
Double-click `index.html` to open it in a browser. Test category filters, search, add-to-bag and quantity controls. WhatsApp and UPI buttons will only work after you set your actual details.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new **public** repository, e.g. `gaba-silk-store`.
3. Upload `index.html`, `style.css`, `script.js` and the `images` folder.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**; select `main` and `/ (root)`, then Save.
6. GitHub will show your public website URL after deployment.

## Payment note
The UPI button opens a UPI payment app with the configured payee and amount. This static website cannot verify payment or automatically update orders. Confirm payment in your bank/UPI app before dispatching goods. For a fully automated checkout, use a payment gateway and its official integration; fees and merchant verification may apply.
