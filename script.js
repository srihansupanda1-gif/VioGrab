document.getElementById('download-btn').addEventListener('click', function() {
    const urlInput = document.getElementById('video-url').value.trim();
    
    if (urlInput === "") {
        alert("Please paste a valid video URL first! 🙌");
        return;
    }

    const loader = document.getElementById('loader');
    const resultContainer = document.getElementById('result-container');
    const downloadBtn = document.getElementById('download-btn');

    // UI Reset
    resultContainer.classList.add('hidden');
    loader.classList.remove('hidden');
    downloadBtn.disabled = true;
    downloadBtn.style.opacity = "0.6";

    // Simulating API Fetching (2 seconds delay)
    setTimeout(() => {
        loader.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        downloadBtn.disabled = false;
        downloadBtn.style.opacity = "1";
        
        // Dynamic Save Link (For now dummy, later from backend API)
        const saveLink = document.getElementById('save-link');
        saveLink.href = urlInput; 
    }, 2000);
});