// Load header and footer in each page... 
Promise.all([
    fetch("header.html").then(response => {
        if (!response.ok) {
            throw new Error("Header could not be loaded...");
        }
        return response.text();
    }),

    fetch("footer.html").then(response => {
        if (!response.ok) {
            throw new Error("Footer could not be loaded...");
        }
        return response.text();
    })
])
.then(([header, footer]) => {
    document.getElementById("header-container").innerHTML = header;
    document.getElementById("footer-container").innerHTML = footer;
})
.catch(error => {
    console.log("Error loading components:", error.message);
});