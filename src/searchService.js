function formatSearchResults(data) {

    return {
        query: data.searchParameters.q,

        results: data.organic.slice(0, 10).map(result => ({
            position: result.position,
            title: result.title,
            url: result.link,
            snippet: result.snippet
        }))
    };
}

module.exports = {
    formatSearchResults
};