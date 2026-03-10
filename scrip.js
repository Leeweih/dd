const clock = document.getElementById('clock');
const hourHand = document.getElementById('hour');
const minHand = document.getElementById('min');
const secHand = document.getElementById('sec');

// Tạo mặt số 1-12
function drawNumbers() {
    const radius = 120;
    for (let i = 1; i <= 12; i++) {
        const num = document.createElement('div');
        num.className = 'number';
        num.innerText = i;
        
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        num.style.left = `calc(50% + ${x}px - 10px)`;
        num.style.top = `calc(50% + ${y}px - 10px)`;
        clock.appendChild(num);
    }
}

function update() {
    const now = new Date();
    
    // Xoay kim
    const s = now.getSeconds();
    const m = now.getMinutes();
    const h = now.getHours();

    const sDeg = (s / 60) * 360;
    const mDeg = (m / 60) * 360 + (s / 60) * 6;
    const hDeg = (h / 12) * 360 + (m / 60) * 30;

    secHand.style.transform = `translateX(-50%) rotate(${sDeg}deg)`;
    minHand.style.transform = `translateX(-50%) rotate(${mDeg}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${hDeg}deg)`;

    // Cập nhật ngày tháng bên trong mặt đồng hồ
    const dayName = now.toLocaleDateString('vi-VN', { weekday: 'short' }).toUpperCase();
    const dateStr = now.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
    
    document.getElementById('display-date').innerText = dateStr;
    document.getElementById('display-day').innerText = dayName;

    // Cập nhật đồng hồ số neon
    document.getElementById('display-digital').innerText = now.toLocaleTimeString('vi-VN', { hour12: false });
}

drawNumbers();
setInterval(update, 1000);
update();