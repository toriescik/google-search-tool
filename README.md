# Google Search Tool

A simple web application that retrieves organic Google search results for a given keyword or search phrase and allows the results to be downloaded as a structured JSON file.

## Live Demo

The application is deployed on Render:

https://google-search-tool-diij.onrender.com/

## Features

- Search Google using a keyword or search phrase
- Retrieve organic search results from the first page
- Display search results in the browser
- Download search results as a structured JSON file
- REST API endpoint for search requests
- Unit tests for the search result formatting logic
- API key stored securely using environment variables

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Axios
- Vitest
- Serper API

## How It Works

The application consists of a simple frontend and a Node.js backend.

1. The user enters a keyword or search phrase into the input field.
2. The frontend sends a request to the Express backend.
3. The backend sends the search request to the Serper API.
4. The returned Google search data is processed by `searchService.js`.
5. Only organic search results are selected and transformed into a simplified structure.
6. The processed results are returned to the frontend as JSON.
7. The results are displayed in the browser.
8. The user can download the results as a structured JSON file.