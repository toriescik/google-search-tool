const { formatSearchResults } = require("../src/searchService");


describe("formatSearchResults", () => {

    test("returns correctly formatted search results", () => {

        const input = {
            searchParameters: {
                q: "software testing"
            },

            organic: [
                {
                    position: 1,
                    title: "Software Testing",
                    link: "https://example.com",
                    snippet: "Example description"
                }
            ]
        };

        const result = formatSearchResults(input);

        expect(result).toEqual({
            query: "software testing",

            results: [
                {
                    position: 1,
                    title: "Software Testing",
                    url: "https://example.com",
                    snippet: "Example description"
                }
            ]
        });
    });


    test("returns maximum 10 results", () => {

        const organicResults = Array.from(
            { length: 15 },
            (_, index) => ({
                position: index + 1,
                title: `Result ${index + 1}`,
                link: `https://example.com/${index + 1}`,
                snippet: `Snippet ${index + 1}`
            })
        );

        const input = {
            searchParameters: {
                q: "software testing"
            },

            organic: organicResults
        };

        const result = formatSearchResults(input);

        expect(result.results).toHaveLength(10);
    });


    test("returns empty results when no organic results exist", () => {

        const input = {
            searchParameters: {
                q: "something"
            },

            organic: []
        };

        const result = formatSearchResults(input);

        expect(result).toEqual({
            query: "something",
            results: []
        });
    });

});