function toggleView(cakeId, viewType) {
  const imageContainer = document.getElementById(`${cakeId}-image`);
  const modelContainer = document.getElementById(`${cakeId}-3d`);
  const buttons = document
    .querySelectorAll(`#${cakeId}-image, #${cakeId}-3d`)
    .forEach((container) => {
      const toggles = container.parentElement.querySelectorAll(".toggle-btn");
      toggles.forEach((btn) => btn.classList.remove("active"));
    });

  const parentCard = imageContainer.closest(".cake-card");
  const toggleButtons = parentCard.querySelectorAll(".toggle-btn");

  if (viewType === "image") {
    imageContainer.style.display = "flex";
    modelContainer.style.display = "none";
    toggleButtons[0].classList.add("active");
    toggleButtons[1].classList.remove("active");
  } else {
    imageContainer.style.display = "none";
    modelContainer.style.display = "block";
    toggleButtons[0].classList.remove("active");
    toggleButtons[1].classList.add("active");
  }
}

function openAR(cakeId) {
  const modelContainer = document.getElementById(`${cakeId}-3d`);
  const modelViewer = modelContainer.querySelector("model-viewer");

  // Switch to 3D view first
  toggleView(cakeId, "3d");

  // Trigger AR after a short delay to ensure model is loaded
  setTimeout(() => {
    if (modelViewer && modelViewer.activateAR) {
      modelViewer.activateAR();
    } else {
      // Fallback: try to click the AR button
      const arButton = modelViewer.querySelector('[slot="ar-button"]');
      if (arButton) {
        arButton.click();
      }
    }
  }, 500);
}

function openFeaturedAR() {
  const featuredContainer = document.querySelector(".featured-model-container");
  const modelViewer = featuredContainer.querySelector("model-viewer");

  // Trigger AR after a short delay to ensure model is loaded
  setTimeout(() => {
    if (modelViewer && modelViewer.activateAR) {
      modelViewer.activateAR();
    } else {
      // Fallback: try to click the AR button
      const arButton = modelViewer.querySelector('[slot="ar-button"]');
      if (arButton) {
        arButton.click();
      }
    }
  }, 500);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
