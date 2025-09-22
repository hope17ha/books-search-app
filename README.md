#Book Search App

This is a simple Node.js app using Express and Handlebars to search for books via the Google Books API.

#Features

- Search for books by keyword

- View book details like title, authors, description, page count, and cover image

- Click links to get more info about each book

#How to Run

Make sure you have Node.js
 installed.

Clone the repository or copy the code.

Run npm install to install dependencies.

Start the server with node app.js (or nodemon app.js if you have nodemon).

Open your browser and go to http://localhost:3000

Use the search box to find books.

#Technologies

* Node.js

* Express

* Handlebars (hbs)

* node-fetch

* Google Books API

#Notes

The app fetches data from Google Books API based on your search query.

It renders results using Handlebars templates.

Static files are served from the public folder.
