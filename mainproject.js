
    
    let observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                
                entry.target.classList.add('active');
            }
        });
    }, {threshold: 0.2 }); 

    let target = document.querySelector('.kums img');
    observer.observe(target);

document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    const images = document.querySelectorAll('.nat img');
    images.forEach((img) => {
        observer.observe(img);
    });
});

