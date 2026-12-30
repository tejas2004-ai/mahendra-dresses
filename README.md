# Mahendra Dresses

Clothing storefront demo for Nandyal, Andhra Pradesh.

Live site: https://tejas2004-ai.github.io/mahendra-dresses/

The homepage uses the original editorial styles and animation modules for the opening logo, silk transition, smooth scrolling, section reveals, card spotlights and mobile menu. The Mahendra mark, botanical decoration and silk texture are recreated locally. Demo photos replace the missing original photography.

## Run locally

From this folder, run `python tools/serve.py` and open http://localhost:4174.

## Catalog

The demo includes sarees, kurtis and suits, men's ethnic wear, shirts, T-shirts, denim, women's dresses and kids' wear. Edit `js/products.js` to update categories, products, prices and images.

Photos are illustrative stock images from Pexels. See `assets/demo/CREDITS.md` for sources and the license link. Images are stored locally. Prices, availability and featured selections are examples.

Homepage selections and their English and Telugu copy live in `js/editorial-data.js`. The original section styles are in `css/section2.css` through `css/section5.css`. The opening transition is in `js/intro.js` and `js/fabric.js`.

The hero uses three locally hosted Pexels photo compositions with separate mobile images. The slideshow supports previous, next and pause controls and respects reduced motion. Photo credits are in `assets/demo/CREDITS.md`. `tools/prepare-hero.py` creates the compositions from the credited photos.

## Shopping features

Search, category and colour filters, wishlist, bag and checkout are included. Account and order data are stored in the browser for demonstration. Checkout creates a test order and does not collect payment. A production store needs a backend, authentication and payment integration.
