document.addEventListener("DOMContentLoaded", () => {
    const channelInput = document.getElementById("channelInput");
    const addChannelBtn = document.getElementById("addChannelBtn");
    const channelList = document.getElementById("channelList");

    // Load channels from storage when popup opens
    chrome.storage.local.get("allowedChannels", (data) => {
        const allowedChannels = data.allowedChannels || [];
        allowedChannels.forEach(addChannelToUI);
    });

    // Handle Add button click
    addChannelBtn.addEventListener("click", () => {
        const channelName = channelInput.value.trim();
        if (channelName) {
            chrome.storage.local.get("allowedChannels", (data) => {
                const allowedChannels = data.allowedChannels || [];
                if (!allowedChannels.includes(channelName)) {
                    allowedChannels.push(channelName);
                    chrome.storage.local.set({ allowedChannels }, () => {
                        addChannelToUI(channelName);
                        channelInput.value = "";
                    });
                }
            });
        }
    });

    // Add channel to UI list
    function addChannelToUI(channelName) {
        const li = document.createElement("li");
        li.textContent = channelName;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "×";
        removeBtn.style.marginLeft = "10px";
        removeBtn.style.background = "red";
        removeBtn.style.color = "white";
        removeBtn.style.border = "none";
        removeBtn.style.cursor = "pointer";
        removeBtn.style.borderRadius = "4px";

        removeBtn.addEventListener("click", () => {
            chrome.storage.local.get("allowedChannels", (data) => {
                let allowedChannels = data.allowedChannels || [];
                allowedChannels = allowedChannels.filter(c => c !== channelName);
                chrome.storage.local.set({ allowedChannels }, () => {
                    li.remove();
                });
            });
        });

        li.appendChild(removeBtn);
        channelList.appendChild(li);
    }
});

// Export whitelist
document.getElementById("exportBtn").addEventListener("click", () => {
    chrome.storage.local.get("allowedChannels", (data) => {
        const allowedChannels = data.allowedChannels || [];
        const blob = new Blob([JSON.stringify(allowedChannels, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "youtube-whitelist.json";
        a.click();
        URL.revokeObjectURL(url);
    });
});

// Import whitelist
document.getElementById("importBtn").addEventListener("click", () => {
    document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const importedList = JSON.parse(e.target.result);
            if (Array.isArray(importedList)) {
                chrome.storage.local.set({ allowedChannels: importedList }, () => {
                    alert("Whitelist imported successfully!");
                    location.reload(); // Refresh popup UI
                });
            } else {
                alert("Invalid file format.");
            }
        } catch (error) {
            alert("Error reading file.");
        }
    };
    reader.readAsText(file);
});

