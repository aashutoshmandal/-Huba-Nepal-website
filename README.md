# HUBA Nepal Website Design

## Project Overview

This project is a front-end design of a clothing brand website called **HUBA Nepal**. The website is made in the style of an online fashion store. It has a navigation bar, a large banner image, product sections, a collection banner, a services section and a footer with store and contact details.

The project is made only with HTML, CSS and JavaScript. It does not use any framework, library or back-end. All the content (product names, prices, store addresses) is written directly in the HTML file.

## Project Objectives

- To design a clean and modern fashion website homepage using only HTML, CSS and JavaScript.
- To build a layout with a centred logo, a large hero image and a text section below it.
- To show products in a horizontal row with their name, price, old price and offer text.
- To add simple interactive features with JavaScript, such as switching between product lists, a banner slider, a cart counter and a search filter.
- To make some parts of the website adjust to tablet and mobile screens using media queries.
- To practise organising code into three separate files (structure, style and behaviour).

## Technologies Used

- **HTML5**: for the structure and content of the page (header, sections, images, links, footer).
- **CSS3**: for layout, colours, spacing, fonts, hover effects and responsive design (Flexbox, CSS Grid and media queries).
- **JavaScript**: for the interactive features (tabs, slider, cart counter and search).

No external libraries or frameworks are used.

## Project Structure

All files are kept in the project root folder. The image files are placed in the same folder as `index.html` and are linked using their file names.

- `index.html`: the main page. It contains the full structure of the website.
- `style.css`: contains all the styling and the responsive rules.
- `script.js`: contains all the JavaScript functionality.
- Image files (`.png`, `.jpg`, `.avif`): the hero banner, product images, simulation collection banner, service icons and footer logo. Examples are `image.png`, `file.avif` and `1707299666444.jpg`.
- `README.md`: this documentation file.

## Features

- **Navigation bar** with links on the left (SHOP, NEW IN, RETAIL), the HUBA logo in the centre, and links on the right (SEARCH, ABOUT US, ACCOUNT, CART).
- **Hero banner** with a large image, the heading "THE PRE FALL EDIT" and a "Discover the Collection" button, with hover effects on the button.
- **Description section** below the banner with a heading on the left and a paragraph and button on the right.
- **Two product lists** (New Arrivals and Trendings), each with 7 products. Each product shows an image, name, offer price (NPR 2,880.00), old price (NPR 3,600.00) and a "Dashain Offer - 20% OFF" text.
- **Horizontal scrolling product rows** with the scrollbar hidden.
- **Tab buttons** to switch between the New Arrivals list and the Trendings list.
- **HUBA Simulation Collection banner** with a title, a button and left and right arrow buttons.
- **Our Services section** with three items: Worldwide Delivery, Made in Nepal, and Exchange & Refund.
- **Footer** with four columns: About HUBA, Our Stores (Kathmandu, Pokhara, Chitwan), Shop Now, and Contact (phone, email, Instagram, Facebook). It also has the logo and a copyright line at the bottom.
- **Cart counter** that increases when a product is clicked.
- **Search bar** that filters products by name.
- **Responsive design** for tablet and mobile screens.

## HTML Implementation

I wrote the page in one file, `index.html`, and divided it into clear sections with comments so it is easy to read.

- The `<head>` contains the character set, the viewport meta tag (for mobile screens), the page title "HUBA NEPAL", and the link to `style.css`.
- Everything inside the `<body>` is placed in a `<div class="main">` container.
- The top of the page uses a `<header class="navbar">` with two `<nav>` elements (left and right) and a `<div class="logo">` in the middle.
- The hero uses a `<section class="hero">` with an `<img>` and a `<div class="banner-content">` for the text over the image.
- The text below the image uses a `<section class="banner-text">` with a heading and a paragraph.
- The first product list is a `<div class="img-flex">`, and the second list is a `<div class="anotherlist">`. Each product is a small `<div>` with an image and four `<p>` tags (name, offer price, old price and offer text).
- The two tab buttons (`btn1` and `btn2`) are placed between the two product lists.
- The simulation collection banner uses a `<section>` with an image, an overlay with a title and button, and two arrow `<button>` elements.
- The services section uses a `<section>` with a heading, a short introduction and three service items, each with an icon image, a title and a description.
- The footer uses a `<footer>` with four columns (using headings, lists and links) and a bottom part with the logo and the copyright text.
- I used `alt` text on the images, `aria-label` on some sections and buttons, and `tel:` and `mailto:` links in the contact area.
- The JavaScript file is linked at the end of the `<body>`, so the page loads first.

## CSS Implementation

All the styling is in `style.css`.

- **Reset and base styles:** I removed the default margin and padding from all elements and used `box-sizing: border-box`. The font used is Arial (with Helvetica and sans-serif as backups), and the main text colour is a dark navy (`#080819`).
- **Navbar:** The navbar uses Flexbox with `justify-content: space-between`. The logo is centred using `position: absolute`, `left: 50%` and `transform: translateX(-50%)`.
- **Hero section:** The hero has a height of `110vh`, rounded corners and the image uses `object-fit: cover` so it fills the area without stretching. The heading and button are placed over the image using absolute positioning.
- **Description section:** The section is 75% wide and centred. A Flexbox row divides it into a heading (45%) and a paragraph (55%).
- **Product rows:** The product lists use Flexbox with `overflow-x: auto` and `scroll-snap-type`, so they can scroll sideways. The scrollbar is hidden. Product images have rounded corners and a height of `70vh`.
- **Tab buttons:** The buttons have a rounded border, a fixed width, and hover colour changes. New Arrivals starts with a dark background and Trendings with a white background.
- **Simulation banner:** The banner has a fixed height, rounded corners, a dark overlay and centred text. The arrow buttons are round and placed on the left and right using absolute positioning.
- **Services section:** It uses CSS Grid with three equal columns. A thin line separates the items.
- **Footer:** It uses CSS Grid with four columns, and the bottom part is centred using Flexbox.
- **Hover effects:** Links and buttons change colour when the mouse is over them, and some use `transition` for smooth changes.
- **Responsiveness:** I used media queries at different screen widths:
  - For the main page: `900px` (tablet) and `600px` (mobile). Here the navbar text becomes smaller, the hero becomes smaller and the description section is stacked into one column on mobile.
  - For the simulation banner: `768px`.
  - For the services section: `900px` and `600px`. The three columns become one column.
  - For the footer: `960px` (two columns) and `560px` (one column).

Note: The CSS file also has some extra classes (such as `.product-card`, `.add-btn` and `.slide-btn`) that were written for a different product slider design. They are not used in the current HTML.

## JavaScript Implementation

All the JavaScript is in `script.js`. The code runs after the page has loaded (`DOMContentLoaded`). It has four parts:

1. **New Arrivals / Trendings tabs:** When the page opens, only the New Arrivals list is shown and the Trendings list is hidden. When the user clicks a button, the matching list is shown and the other list is hidden. The active button turns black with white text.
2. **Simulation banner slider:** An array of two slides is stored in JavaScript. Each slide has an image, a title and a button text. When the user clicks the left or right arrow, the current slide changes, and the image, title and button text are updated. The slider moves in a loop, so it goes back to the first slide after the last one. It does not change automatically.
3. **Click-to-add cart counter:** Each product card in both lists can be clicked. Every click adds 1 to a counter, and the CART link in the navigation shows the number, for example `CART (3)`. This is only a counter to show the idea. It does not store products, prices or a real cart.
4. **Quick search filter:** When the user clicks SEARCH, a search bar is created with JavaScript and shown under the navbar. Clicking SEARCH again hides it. As the user types, the products whose names do not match the text are hidden. Since all the products currently have the same name, a search for "wraith" or "jacket" shows all of them.

## How to Run the Project

1. Download or copy the whole project folder to your computer.
2. Make sure `index.html`, `style.css`, `script.js` and all the image files are in the same folder.
3. Double-click `index.html` to open it in a web browser such as Chrome, Edge or Firefox.
4. (Optional) If you use Visual Studio Code, you can right-click `index.html` and choose "Open with Live Server" to see changes as you edit.

No installation or internet connection is needed to run the website. Some images are in `.avif` format, so a modern browser is recommended.

## Learning Outcomes

While making this project, I learned:

- How to plan and write a webpage structure using HTML5 sections, headings, lists, images and links.
- How to use CSS Flexbox and CSS Grid to arrange content in rows and columns.
- How to use positioning to place text and buttons over an image and to centre the logo.
- How to make horizontal scrolling rows and how to hide the scrollbar.
- How to use media queries to adjust the layout for tablet and mobile screens.
- How to use hover effects and transitions to make the design more interactive.
- How to select elements with JavaScript, listen to click and input events, and change text, styles and images.
- How to keep HTML, CSS and JavaScript in separate files so the project is organised.
- How to find and fix layout problems by testing the page in the browser.

## Author

**Aashitosh Mandal**