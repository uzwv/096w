// Hàm phát âm thanh khi click
function playSoundAndRedirect(event) {
    // Lấy thẻ audio
    const sound = document.getElementById('clickSound');
    
    // Phát âm thanh
    if (sound) {
        sound.currentTime = 0; // Reset về đầu
        sound.volume = 0.5; // Chỉnh âm lượng 50%
        sound.play().catch(e => console.log("Trình duyệt chặn autoplay âm thanh"));
    }

    // Hiệu ứng click (thêm class tạm thời)
    const target = event.currentTarget;
    target.style.transform = "scale(0.9)";
    target.style.transition = "transform 0.1s";
    
    setTimeout(() => {
        target.style.transform = "";
    }, 150);

    // Cho phép trình duyệt mở link sau khi phát âm thanh (không cần preventDefault)
    // Link sẽ tự động mở ở tab mới do có target="_blank" trên thẻ a
}
