document.addEventListener("DOMContentLoaded", () => {
    const fallingContainer = document.getElementById("falling-container");

    const symbols = ["❤️","💖","💕","💘","💝","✨","🎂","🌟","💞","🎉","🥳"];

    function createFallingItem() {
        const item = document.createElement("div");
        item.classList.add("falling-item");
        item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        item.style.left = Math.random() * window.innerWidth + "px";
        item.style.fontSize = (20 + Math.random()*40) + "px";
        item.style.animationDuration = (4 + Math.random()*5) + "s";
        item.style.opacity = (0.5 + Math.random()*0.5);
        fallingContainer.appendChild(item);

        // إزالة العنصر بعد انتهاء السقوط
        setTimeout(() => {
            item.remove();
        }, 9000);
    }

    // إنشاء عناصر باستمرار كل 150ms
    setInterval(createFallingItem, 150);
});