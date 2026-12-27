
const musicData = {
    karaoke: {
        title: "Karaoke Collection",
        description: "Enjoy karaoke tracks from Thadi x Creations.",
        videos: [
            {
                id: "P9x7mHleO38",
                title: "Karaoke 01",
                description: "Karaoke music collection."
            },
            {
                id: "TYaNgAjLBwc",
                title: "Karaoke 02",
                description: "Karaoke music collection."
            },
            {
                id: "l7msTKZcBnA",
                title: "Karaoke 03",
                description: "Karaoke music collection."
            }
        ]
    },

    ai: {
        title: "AI Songs",
        description: "Discover AI-created music.",
        videos: [
            {
                id: "8dToCtczbi4",
                title: "AI Song 01",
                description: "AI music collection."
            },
            {
                id: "nqzW9myfJkY",
                title: "AI Song 02",
                description: "AI music collection."
            },
            {
                id: "6YrbunyTY_E",
                title: "AI Song 03",
                description: "AI music collection."
            }
        ]
    },

    theme: {
        title: "Main Theme Songs",
        description: "Explore theme music from Thadi x Creations.",
        videos: [
            {
                id: "65NmFnqtWlY",
                title: "Main Theme 01",
                description: "Main theme music collection."
            }
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const category = params.get("category") || "karaoke";
const selectedCategory = musicData[category] || musicData.karaoke;

const titleElement = document.getElementById("categoryTitle");
const descriptionElement = document.getElementById("categoryDescription");
const grid = document.getElementById("musicGrid");
const searchInput = document.getElementById("videoSearch");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

titleElement.textContent = selectedCategory.title;
descriptionElement.textContent = selectedCategory.description;
document.title = selectedCategory.title + " | Thadi x Creations";

function displayVideos(searchText = "") {
    const filteredVideos = selectedCategory.videos.filter(video =>
        (video.title + " " + video.description)
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );

    grid.innerHTML = "";

    filteredVideos.forEach(video => {
        const card = document.createElement("article");
        card.className = "video-card";

        const thumbnail = document.createElement("div");
        thumbnail.className = "video-thumbnail";

        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube.com/embed/" + video.id;
        iframe.title = video.title;
        iframe.loading = "lazy";
        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        thumbnail.appendChild(iframe);

        const info = document.createElement("div");
        info.className = "video-info";

        const heading = document.createElement("h3");
        heading.textContent = video.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = video.description;

        info.appendChild(heading);
        info.appendChild(paragraph);

        card.appendChild(thumbnail);
        card.appendChild(info);
        grid.appendChild(card);
    });

    resultCount.textContent =
        filteredVideos.length + " video(s) found";

    noResults.hidden = filteredVideos.length !== 0;
}

searchInput.addEventListener("input", event => {
    displayVideos(event.target.value);
});

displayVideos();
