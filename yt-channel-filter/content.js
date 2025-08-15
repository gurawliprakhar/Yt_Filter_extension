function filterVideos() {
    chrome.storage.local.get("allowedChannels", (data) => {
        const allowedChannels = data.allowedChannels || [];

        // All possible video containers on YouTube
        const selectors = [
            "ytd-rich-item-renderer",       // Homepage videos
            "ytd-video-renderer",           // Search results
            "ytd-compact-video-renderer"    // Sidebar recommendations
        ];

        selectors.forEach(selector => {
            const videos = document.querySelectorAll(selector);

            videos.forEach(video => {
                const channelElem = video.querySelector("#channel-name a");
                if (channelElem) {
                    const channelName = channelElem.innerText.trim();

                    // Hide video if channel is NOT in the whitelist
                    if (!allowedChannels.includes(channelName)) {
                        video.style.display = "none";
                    } else {
                        video.style.display = "";
                    }
                }
            });
        });
    });
}

// Run filter when page loads
window.addEventListener("load", filterVideos);

// Run filter when scrolling or new videos load (YouTube uses dynamic loading)
const observer = new MutationObserver(filterVideos);
observer.observe(document.body, { childList: true, subtree: true });
