// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Tùy chỉnh Intersection Observer để theo dõi khi phần tử xuất hiện trên màn hình
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Khi phần tử lọt vào tầm nhìn của người dùng
            if (entry.isIntersecting) {
                // Thêm class 'show' để kích hoạt animation CSS
                entry.target.classList.add('show');
                // Ngừng theo dõi sau khi đã hiển thị để tối ưu hiệu suất
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Lấy các phần tử cần hiệu ứng trượt từ trái và phải
    const hiddenLeftElements = document.querySelectorAll('.hidden-left');
    const hiddenRightElements = document.querySelectorAll('.hidden-right');

    // Yêu cầu observer theo dõi các phần tử này
    hiddenLeftElements.forEach(el => observer.observe(el));
    hiddenRightElements.forEach(el => observer.observe(el));
});