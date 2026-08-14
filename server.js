const express = require("express");
const axios = require("axios");
require("dotenv").config();

const { formatSearchResults } = require("./src/searchService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/api/search", async (req, res) => {

    const query = req.query.q;

    try {

        const response = await axios.post(
            "https://google.serper.dev/search",
            {
                q: query
            },
            {
                headers: {
                    "X-API-KEY": process.env.SERPER_API_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        const results = formatSearchResults(response.data);

        res.json(results);

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            error: "Search request failed"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});