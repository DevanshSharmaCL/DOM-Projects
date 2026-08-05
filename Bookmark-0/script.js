// Select Elements
const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const saveBtn = document.getElementById("saveBtn");
const bookmarkList = document.getElementById("bookmarkList");
// Get bookmarks from localStorage
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
// Render bookmarks when page loads
renderBookmarks();
// Save Button Event
saveBtn.addEventListener("click", saveBookmark);

// ------------------------------
// Save Bookmark
// ------------------------------

function saveBookmark() {
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    // Validation
    if (title === "" || url === "") {
        alert("Please fill all fields");
        return;
    }
    if (!url.startsWith("http")) {
        alert("URL should start with http or https");
        return;
    }
    // Create Object
    const bookmark = {
        title: title,
        url: url
    };
    // Add to array
    bookmarks.push(bookmark);
    // Save in Local Storage
    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );
    // Render Again
    renderBookmarks();
    // Clear Inputs
    titleInput.value = "";
    urlInput.value = "";
}

// Render Function

function renderBookmarks() {
    bookmarkList.innerHTML = "";
    bookmarks.forEach(function(bookmark, index) {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${bookmark.title}</span>
            <div>
                <a href="${bookmark.url}" target="_blank">
                    Visit
                </a>
                <button class="editBtn" onclick="editBookmark(${index})">
                    Edit
                </button>
            </div>
        `;
        bookmarkList.appendChild(li);
    });
}

function editBookmark(index) {

    // Put old values into the inputs
    titleInput.value = bookmarks[index].title;
    urlInput.value = bookmarks[index].url;
    // Remove the old bookmark
    bookmarks.splice(index, 1);
    // Update localStorage
    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );
    // Refresh UI
    renderBookmarks();
}