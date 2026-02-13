function initUpload() {
    const fileInput = document.querySelector(".drop-area input");
    const dropArea = document.querySelector(".drop-area");

    if (!fileInput || !dropArea) return;

   
    dropArea.addEventListener("click", () => {
        fileInput.click();
    });

 
    fileInput.addEventListener("change", () => {
        if (fileInput.files.length > 0) {
            alert(fileInput.files.length + " image(s) selected ✔️");
        }
    });
}

async function analyzeImages() {
    const fileInput = document.querySelector(".drop-area input");
    if (!fileInput || fileInput.files.length === 0) {
        alert("Please select an image first!");
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("image", file);

    const app = document.getElementById("app");
    // Show loading state
    const originalContent = app.innerHTML;
    app.innerHTML = '<div class="loading">Analyzing...</div>'; // simple loading state

    try {
        const response = await fetch("http://localhost:5000/analyze", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.statusText}`);
        }

        const data = await response.json();
        displayResults(data.results, originalContent);
    } catch (error) {
        console.error("Error analyzing image:", error);
        alert("Failed to analyze image. Ensure the backend is running.\nError: " + error.message);
        app.innerHTML = originalContent;
    }
}

function displayResults(results, originalContent) {
    const app = document.getElementById("app");
    let resultHtml = `<div class="results-container">
        <h2>Analysis Results</h2>
        <ul>`;
    
    results.forEach(res => {
        resultHtml += `<li><strong>${res.label}</strong>: ${(res.confidence * 100).toFixed(2)}%</li>`;
    });

    resultHtml += `</ul>
        <button onclick="location.reload()">Analyze Another</button>
    </div>`;

    app.innerHTML = resultHtml;
}