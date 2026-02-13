const app = document.getElementById("app");


function loadHome() {
    fetch("components/home.html")
        .then(res => res.text())
        .then(html => {
            app.innerHTML = html;
        })
        .catch(err => console.error("Home load error:", err));
}


function loadUpload() {
    fetch("components/upload.html")
        .then(res => res.text())
        .then(html => {
            app.innerHTML = html;
            initUpload(); 
        })
        .catch(err => console.error("Upload load error:", err));
}

loadHome();