function generateJSON() {
  const fileInput = document.getElementById("videoInput");
  const title = document.getElementById("title").value || "Untitled Video";
  const desc = document.getElementById("desc").value || "No description";

  if (!fileInput.files.length) {
    alert("Please select a video file first!");
    return;
  }

  const fileName = fileInput.files[0].name;

  // Replace YOURNAME with your GitHub username
  const src = `https://cdn.jsdelivr.net/gh/YOURNAME/kdtube-videos/videos/${fileName}`;
  const thumb = "https://via.placeholder.com/640x360.png?text=" + encodeURIComponent(title);

  const jsonEntry = {
    "title": title,
    "desc": desc,
    "src": src,
    "thumb": thumb
  };

  document.getElementById("output").value = JSON.stringify(jsonEntry, null, 2);
}