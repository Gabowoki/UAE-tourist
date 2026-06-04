document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".item");

    if (buttons.length > 0 && items.length > 0) {
        buttons.forEach(button => {
            button.addEventListener("click", () => {
                buttons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const target = button.getAttribute("data-target");

                items.forEach(item => {
                    const category = item.getAttribute("data-category");
                    
                    if (target === "all" || target === category) {
                        item.classList.remove("hide");
                    } else {
                        item.classList.add("hide");
                    }
                });
            });
        });
    }
});