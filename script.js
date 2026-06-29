// MODAL
function openModal(){
    document.getElementById("modal").style.display="flex";
}

function closeModal(){
    document.getElementById("modal").style.display="none";
}

// ЗБЕРЕЖЕННЯ ЗАЯВКИ
function saveOrder(){
    let name=document.getElementById("name").value;
    let phone=document.getElementById("phone").value;
    let work=document.getElementById("work").value;

    if(!name||!phone||!work){
        document.getElementById("msg").innerText="Заповніть всі поля!";
        return;
    }

    let orders=JSON.parse(localStorage.getItem("orders"))||[];

    orders.push({name,phone,work});
    localStorage.setItem("orders",JSON.stringify(orders));

    document.getElementById("msg").innerText="Заявку збережено!";
}

// КАЛЬКУЛЯТОР
function calcPrice(){
    let price=document.getElementById("service").value;
    let qty=document.getElementById("qty").value;

    let total=price*qty;

    document.getElementById("result").innerText=
    "Вартість: "+total+" грн";
}

// АДМІНКА
function showOrders(){
    let orders=JSON.parse(localStorage.getItem("orders"))||[];
    let box=document.getElementById("orders");

    box.innerHTML="";

    orders.forEach((o,i)=>{
        box.innerHTML+=`
        <div style="background:#1c2335;margin:10px;padding:10px;border-radius:8px;">
            <b>${o.name}</b><br>
            ${o.phone}<br>
            ${o.work}
        </div>`;
    });
}

const BOT_TOKEN = "8931133922:AAFP_C1HZGjchdkWw5XSFvHF3zFnx4bYu6g";
const CHAT_ID = "6379924871";

function sendToTelegram(name, phone, work){

    let text =
`🚗 Нова заявка CAR SERVIS GARAGE

👤 Ім'я: ${name}
📞 Телефон: ${phone}
🔧 Послуга: ${work}`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Telegram OK:", data);
    })
    .catch(err => {
        console.log("Telegram ERROR:", err);
    });
}

function saveOrder(){
    let name=document.getElementById("name").value;
    let phone=document.getElementById("phone").value;
    let work=document.getElementById("work").value;

    if(!name||!phone||!work){
        document.getElementById("msg").innerText="Заповніть всі поля!";
        return;
    }

    let orders=JSON.parse(localStorage.getItem("orders"))||[];
    orders.push({name,phone,work});
    localStorage.setItem("orders",JSON.stringify(orders));

    sendToTelegram(name,phone,work); // 🔥 ВІДПРАВКА В TG

    document.getElementById("msg").innerText="Заявку відправлено 🚀";
}

function aiHelp(){
    let q = document.getElementById("question").value.toLowerCase();
    let result = "";

    if(q.includes("шум") || q.includes("скрегіт")){
        result = "Можлива проблема з гальмами або підвіскою. Рекомендуємо діагностику.";
    }
    else if(q.includes("дим")){
        result = "Перевірте двигун або масло. Може бути перегрів.";
    }
    else if(q.includes("не заводиться")){
        result = "Ймовірно акумулятор або стартер. Потрібна перевірка.";
    }
    else if(q.includes("шина") || q.includes("колес")){
        result = "Можливо прокол або дисбаланс. Заїдьте на шиномонтаж.";
    }
    else{
        result = "Рекомендуємо записатися на діагностику для точного визначення проблеми.";
    }

    document.getElementById("aiResult").innerText = "🤖 " + result;
}

// ===== БАЗА ПОСЛУГ =====
let services = JSON.parse(localStorage.getItem("services")) || [
    {name:"Зварювальні роботи", price:500},
    {name:"Шиномонтаж", price:300},
    {name:"Заміна масла", price:400},
    {name:"Заміна колодок", price:600}
];

// ===== ЗБЕРЕЖЕННЯ =====
function savePrices(){
    localStorage.setItem("services", JSON.stringify(services));
    alert("Ціни збережено!");
    updateSelect();
}

// ===== АДМІНКА РЕДАГУВАННЯ =====
function loadAdmin(){
    let box = document.getElementById("adminList");
    box.innerHTML = "";

    services.forEach((s,i)=>{
        box.innerHTML += `
        <div class="admin-row">
            <input value="${s.name}" onchange="services[${i}].name=this.value">
            <input type="number" value="${s.price}" onchange="services[${i}].price=this.value">
        </div>
        `;
    });
}

// ===== ОНОВИТИ SELECT =====
function updateSelect(){
    let sel = document.getElementById("serviceSelect");
    sel.innerHTML = "";

    services.forEach((s,i)=>{
        sel.innerHTML += `<option value="${i}">
            ${s.name} — ${s.price} грн
        </option>`;
    });
}

// ===== КАЛЬКУЛЯТОР =====
function calcTotal(){
    let index = document.getElementById("serviceSelect").value;
    let count = document.getElementById("count").value;

    let total = services[index].price * count;

    document.getElementById("totalPrice").innerText =
    "💰 Всього: " + total + " грн";
}

// ===== ІНІЦІАЛІЗАЦІЯ =====
loadAdmin();
updateSelect();

function sendAI(){
    let input = document.getElementById("aiInput");
    let text = input.value.toLowerCase();

    if(text === "") return;

    addMsg(text, "user");

    let answer = "";

    if(text.includes("не заводиться") || text.includes("стартер")){
        answer = "🔧 Можлива проблема зі стартером або акумулятором. Рекомендую діагностику.";
    }
    else if(text.includes("шум") || text.includes("стук")){
        answer = "⚙️ Ймовірно підвіска або гальма. Варто перевірити ходову.";
    }
    else if(text.includes("дим")){
        answer = "🚨 Може бути перегрів двигуна або масло. Потрібна перевірка.";
    }
    else if(text.includes("шина") || text.includes("колес")){
        answer = "🛞 Можливий прокол або дисбаланс коліс.";
    }
    else if(text.includes("масло")){
        answer = "🛢 Рекомендується заміна масла кожні 8–10 тис. км.";
    }
    else{
        answer = "🤖 Я рекомендую заїхати на діагностику — ми точно визначимо проблему.";
    }

    setTimeout(()=>{
        addMsg(answer, "bot");
    }, 800);

    input.value = "";
}

function addMsg(text, type){
    let body = document.getElementById("aiBody");

    let div = document.createElement("div");
    div.classList.add("ai-msg", type);
    div.innerText = text;

    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function getLocation(){
    if(!navigator.geolocation){
        document.getElementById("geoResult").innerText = "Геолокація не підтримується";
        return;
    }

    navigator.geolocation.getCurrentPosition(position=>{
        let userLat = position.coords.latitude;
        let userLng = position.coords.longitude;

        // 📍 СТО (Скала-Подільська)
        let stoLat = 48.8512;
        let stoLng = 26.2075;

        let distance = calcDistance(userLat, userLng, stoLat, stoLng);

        document.getElementById("geoResult").innerText =
        "🚗 Ви приблизно за " + distance.toFixed(1) + " км від СТО";
    });
}

// формула відстані
function calcDistance(lat1, lon1, lat2, lon2){
    const R = 6371;
    const dLat = (lat2-lat1) * Math.PI/180;
    const dLon = (lon2-lon1) * Math.PI/180;

    const a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1*Math.PI/180) *
        Math.cos(lat2*Math.PI/180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
}

function sendToTelegram(name, phone, work){

    let text =
`🚗 Нова заявка CAR GARAGE

👤 ${name}
📞 ${phone}
🔧 ${work}`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text,
            parse_mode: "HTML"
        })
    });
}

body: JSON.stringify({
    chat_id: CHAT_ID,
    text: text,
    reply_markup: {
        inline_keyboard: [
            [{ text: "📞 Зателефонувати", url: "tel:+380975570908" }],
            [{ text: "🗺 Маршрут", url: "https://maps.google.com" }]
        ]
    }
})

function reveal(){
    let elements = document.querySelectorAll(".fade");

    elements.forEach(el=>{
        let top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", reveal);