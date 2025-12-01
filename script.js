const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery a");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        
        // Remove Active State
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        let category = btn.getAttribute("data-category");

        galleryItems.forEach(item => {
            let itemCat = item.getAttribute("data-category");

            if (category === "all" || category === itemCat) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});
