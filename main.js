// Smooth scroll to Projects section
document.getElementById("viewProjectsBtn").addEventListener("click", function() {
  const projectsSection = document.getElementById("projects");
  projectsSection.scrollIntoView({ behavior: "smooth" });
});
