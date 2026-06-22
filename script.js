document.getElementById('download-btn').addEventListener('click', async function() {
    const urlInput = document.getElementById('video-url').value.trim();
    
    if (urlInput === "") {
        alert("Please paste a valid video URL first! 🙌");
        return;
    }

    const loader = document.getElementById('loader');
    const resultContainer = document.getElementById('result-container');
    const downloadBtn = document.getElementById('download-btn');

    resultContainer.classList.add('hidden');
    loader.classList.remove('hidden');
    downloadBtn.disabled = true;
    downloadBtn.style.opacity = "0.6";

    try {
        const response = await fetch('https://sturdy-spoon-5vg4jqjv7w4934vv7-5000.app.github.dev/fetch-video', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url: urlInput })
        });

        const data = await response.json();

        if (data.success && data.download_url) {
            loader.classList.add('hidden');
            resultContainer.classList.remove('hidden');
            
            const saveLink = document.getElementById('save-link');
            saveLink.href = data.download_url;
        } else {
            alert("Oops! The video could not be fetched. Check the Link. 🥲");
            loader.classList.add('hidden');
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Can't connect to the backend server! Check if app.py is running in the terminal. ⚡");
        loader.classList.add('hidden');
    } finally {
        downloadBtn.disabled = false;
        downloadBtn.style.opacity = "1";
    }
});