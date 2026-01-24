// Store the "scroll to top" icon object once to avoid querying the DOM on every scroll event
const iconUp = document.querySelector(".icon-up");

// Listen for scroll events to toggle visibility of the "scroll to top" icon
document.addEventListener("scroll", function () {
  // Show the icon after the user scrolls down a 40 pixels
  if (window.scrollY > 40) {
    iconUp?.classList.add("block");
  } else {
    // Hide the icon when near the top of the page
    iconUp?.classList.remove("block");
  }
});

// Smooth scroll to top when the icon is clicked
iconUp?.addEventListener("click", function (e) {
  e.preventDefault(); // Prevent default anchor behavior - jumping to the top instantly
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/**
 * Fetches TV show search results from the TVmaze API.
 *
 * @param {string} query Search query string
 * @returns {Promise<Array>} Array of TVmaze search results
 */
async function searchMovies(query) {
  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error("NOT OK");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API error:", error);
  }
}

/**
 * Creates a clickable link element containing a TV show's image
 *
 * @param {Object} result TVmaze search result
 * @param {Object} result.show TV show data
 * @returns {HTMLAnchorElement | null} Link element or null if data is invalid
 */
const createMovieElement = (result) => {
  // Test if show data exists
  if (!result.show) {
    return null;
  }

  const show = result.show; // Extract show data
  const imgSrc = show.image?.medium || "assets/img/placeholder.png"; // Use placeholder if no image available
  const imgAlt = show.name || "No title available"; // Use default alt text if no name available

  const imgElement = document.createElement("img"); // Create image element
  const linkElement = document.createElement("a"); // Create link element

  imgElement.src = imgSrc;
  imgElement.alt = imgAlt;

  linkElement.href = show.url || "#"; // Link to show's official page or "#" if unavailable
  linkElement.target = "_blank";

  linkElement.appendChild(imgElement); // Nest image inside link
  return linkElement; // Return the complete link element with nested image
};

/**
 * Fetches movies based on selected category and renders them
 *
 * @param {string} category Selected movie category from the dropdown
 */
function returnMovies(category) {
  searchMovies(category).then((results) => {
    // Search for movies based on the selected category - searchMovies() in script.js
    results.forEach((result) => {
      // Create and append an image element - createMovieElement() in script.js
      moviesContainer.appendChild(createMovieElement(result));
    });
  });
}
