let selectionData = {
    flower: "",
    chocolate: "",
    answer: "",
    time: ""
};

// 1. بداية الأنيميشن والموسيقى
window.onload = () => {
    createPetals();
    setTimeout(() => {
        transitionTo('scene-2');
        startTypewriter();
    }, 4000);
};

function transitionTo(sceneId) {
    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
    document.getElementById(sceneId).classList.add('active');
    
    // تشغيل الموسيقى عند أول تفاعل
    const audio = document.getElementById('bgMusic');
    audio.play().catch(() => console.log("Music needs interaction"));
}

// 2. تأثير الكتابة
function startTypewriter() {
    setTimeout(() => document.getElementById('msg2').classList.remove('hidden'), 2000);
    setTimeout(() => document.getElementById('msg3').classList.remove('hidden'), 4000);
    setTimeout(() => document.getElementById('btn-next-2').classList.remove('hidden'), 6000);
}

document.getElementById('btn-next-2').onclick = () => transitionTo('scene-3');

// 3. اختيار الهدايا
function selectItem(category, value) {
    selectionData[category] = value;
    const nextScene = category === 'flower' ? 'scene-4' : 'scene-5';
    transitionTo(nextScene);
}

// 4. الأسئلة
function wrongAnswer() {
    alert("غلط 😢 .. حاولي تاني يا روحي");
}

function rightAnswer() {
    selectionData.answer = "أكتر من الدنيا ومن نفسي ❤️";
    selectionData.time = new Date().toLocaleString();
    transitionTo('scene-final');
    sendDataToServer(); // إرسال البيانات فوراً
}

function showLove() {
    transitionTo('scene-heart');
}

// 5. إرسال البيانات للخادم
async function sendDataToServer() {
    try {
        await fetch('http://localhost:3000/send-love', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(selectionData)
        });
    } catch (err) {
        console.error("Error sending data:", err);
    }
}

// 6. توليد الورد المتساقط
function createPetals() {
    const container = document.getElementById('petals');
    for (let i = 0; i < 30; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.width = Math.random() * 15 + 10 + 'px';
        petal.style.height = petal.style.width;
        petal.style.animationDuration = Math.random() * 3 + 2 + 's';
        petal.style.delay = Math.random() * 5 + 's';
        container.appendChild(petal);
    }
}