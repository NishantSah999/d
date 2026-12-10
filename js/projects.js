// Projects filtering JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-large');
    const emptyState = document.getElementById('emptyState');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active button
                filterBtns.forEach(b => {
                    b.classList.remove('filter-btn-active');
                    b.setAttribute('aria-pressed', 'false');
                });
                this.classList.add('filter-btn-active');
                this.setAttribute('aria-pressed', 'true');
                
                const filterValue = this.getAttribute('data-filter');
                
                let visibleCount = 0;
                
                // Filter projects
                projectCards.forEach(card => {
                    if (filterValue === 'all') {
                        card.style.display = 'block';
                        visibleCount++;
                    } else {
                        const cardCategory = card.getAttribute('data-category');
                        if (cardCategory === filterValue) {
                            card.style.display = 'block';
                            visibleCount++;
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
                
                // Show/hide empty state
                if (emptyState) {
                    if (visibleCount === 0) {
                        emptyState.style.display = 'block';
                    } else {
                        emptyState.style.display = 'none';
                    }
                }
            });
        });
    }
});
