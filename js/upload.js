(() => {
  const fileInput = document.getElementById("artistImageUpload");
  const urlInput = document.getElementById("artistImage");
  const imagePreview = document.getElementById("imagePreview");

  if (!fileInput || !urlInput || !imagePreview) return;

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) {
      imagePreview.style.display = "none";

      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      fileInput.value = "";
      imagePreview.style.display = "none";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.src = e.target.result;
      imagePreview.style.display = "block";
    };
    reader.readAsDataURL(file);
  });

  urlInput.addEventListener("input", () => {
    if (urlInput.value.trim() === "") {
      imagePreview.style.display = "none";
      fileInput.value = "";
    } else {
      imagePreview.src = urlInput.value.trim();
      imagePreview.style.display = "block";

      fileInput.value = "";
    }
  });
})();
