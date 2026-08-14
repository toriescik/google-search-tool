const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");
const downloadButton = document.getElementById("downloadButton");


let searchData = null;

searchButton.addEventListener("click", async () => {

    const query = searchInput.value.trim();

    if (!query) {
        resultsContainer.innerHTML = "<p>Please enter a search term.</p>";
        return;
    }

    resultsContainer.innerHTML = "<p>Searching...</p>";

    try {

        const response = await fetch(
            `/api/search?q=${encodeURIComponent(query)}`
        );

        const data = await response.json();
        searchData = data;
        console.log("API response:", data);

        if (!response.ok) {
            throw new Error(data.error || "Search failed");
        }

        displayResults(data);
        downloadButton.hidden = false;

    } catch (error) {

        resultsContainer.innerHTML = `
            <p>Error: ${error.message}</p>
        `;
    }
});


function displayResults(data) {

    resultsContainer.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = `Results for: "${data.query}"`;

    resultsContainer.appendChild(heading);

    data.results.forEach(result => {

        const resultElement = document.createElement("div");

        resultElement.classList.add("result");

        resultElement.innerHTML = `
            <h3>
                <a href="${result.url}" target="_blank">
                    ${result.title}
                </a>
            </h3>

            <p>${result.url}</p>

            <p>${result.snippet}</p>
        `;

        resultsContainer.appendChild(resultElement);
    });
}

downloadButton.addEventListener("click", () => {

    if (!searchData) {
        return;
    }

    const json = JSON.stringify(searchData, null, 2);

    const blob = new Blob(
        [json],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "google-results.json";

    link.click();

    URL.revokeObjectURL(url);
});