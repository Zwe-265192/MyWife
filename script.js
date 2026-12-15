// 1. Motivation Messages (မင်းရဲ့ အားပေးစကားတွေကို ဒီမှာ ပြင်ထည့်ပါ)
const motivations = [
    "အေးမြတ်သန္တာစိုးရေ၊ စာတွေနဲ့ နပန်းလုံးနေရတာ ငါသိတယ်။ ဒါပေမယ့် မင်းက တော်တော်လေး ကြိုးစားနေတာပါ။",
    "ပန်းချီနဲ့ ဖလော်ဆော်ဖီ အားနည်းနေတယ်ဆိုတာ ပြဿနာမဟုတ်ဘူး။ တစ်ဆင့်ချင်း လေ့လာသွားရအောင်။",
    "စိတ်ညစ်လာရင် ခဏရပ်ပြီး အသက်ပြင်းပြင်းရှုလိုက်ပါ။ ငါ အမြဲ ဘေးနားမှာ ရှိပါတယ်။",
    "မင်းက ငါ့အတွက် အရေးကြီးဆုံးပါ။ သင်တန်းထွက်ပြေးချင်စိတ်ပေါက်လာရင်တောင် ငါ့ကို လာပြောဦး။",
    "အစားအသောက် မှန်မှန်စားပါဦး။ ကျန်းမာရေးက ပထမဆုံးပါ။",
    "မင်း ပင်ပန်းနေတာကို မြင်ရတာ ငါလည်း စိတ်မကောင်းဘူး။ ဒါပေမယ့် မင်း လုပ်နိုင်ပါတယ်။",
    "တစ်နေ့ချင်း ဖြတ်သန်းရအောင်။ မနက်ဖန်အတွက် စိတ်မပူပါနဲ့။",
    "မင်း ရဲ့ ကြိုးစားမှုကို ငါ တကယ်ကို ဂုဏ်ယူပါတယ်။"
];

const motivationText = document.getElementById("motivationText");
const newMotivationBtn = document.getElementById("newMotivationBtn");

function showRandomMotivation() {
    const randomIndex = Math.floor(Math.random() * motivations.length);
    motivationText.textContent = motivations[randomIndex];
}
newMotivationBtn.addEventListener("click", showRandomMotivation);

// 2. Art & Philosophy Tips
const artPhilosophyTips = [
    "🎨 ပန်းချီ: မျဉ်းဖြောင့်ဆွဲတဲ့အခါ လက်ကို မတုန်အောင် အသက်ကို ထိန်းပြီး ဖြည်းဖြည်းဆွဲပါ။",
    "🧠 ဖလော်ဆော်ဖီ: 'ငါ ဘာကြောင့် ဒီလိုတွေးနေတာလဲ?' လို့ ကိုယ့်ကိုယ်ကို မေးကြည့်ပါ။",
    "🎨 ပန်းချီ: စက်ဝိုင်းဆွဲဖို့ ခဲတံကို ချော်စက်လို လှည့်ပြီး လေ့ကျင့်ပါ။",
    "🧠 ဖလော်ဆော်ဖီ: ဒဿနပညာရှင် Socrates က 'ငါဘာမှမသိဘူးဆိုတာ ငါသိတယ်' လို့ ပြောခဲ့တယ်။",
    "🎨 ပန်းချီ: အရိပ်အယောင်ဆွဲတဲ့အခါ အလင်းရောင်ရဲ့ ဦးတည်ချက်ကို အရင်ကြည့်ပါ။",
    "🧠 ဖလော်ဆော်ဖီ: မေးခွန်းတစ်ခုကို နှစ်ဖက်စလုံးကနေ စဉ်းစားကြည့်ပါ။"
];

const artPhilosophyTip = document.getElementById("artPhilosophyTip");
const newTipBtn = document.getElementById("newTipBtn");

function showRandomTip() {
    const randomIndex = Math.floor(Math.random() * artPhilosophyTips.length);
    artPhilosophyTip.textContent = artPhilosophyTips[randomIndex];
}
newTipBtn.addEventListener("click", showRandomTip);
showRandomTip();

// 3. Daily Routine Active Highlight
function updateRoutineHighlight() {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const items = document.querySelectorAll("#routineList li");

    items.forEach((item, index) => {
        const timeStr = item.getAttribute("data-time");
        const [h, m] = timeStr.split(":").map(Number);
        const itemMinutes = h * 60 + m;

        const nextItem = items[index + 1];
        let nextMinutes = 24 * 60;
        if (nextItem) {
            const [nh, nm] = nextItem.getAttribute("data-time").split(":").map(Number);
            nextMinutes = nh * 60 + nm;
        }

        if (currentMinutes >= itemMinutes && currentMinutes < nextMinutes) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
}
setInterval(updateRoutineHighlight, 60000);
updateRoutineHighlight();

// 4. Alarm Enable (Notifications)
const enableAlarmBtn = document.getElementById("enableAlarmBtn");
const alarmStatus = document.getElementById("alarmStatus");

enableAlarmBtn.addEventListener("click", async () => {
    if (!("Notification" in window)) {
        alarmStatus.textContent = "ဒီ Browser မှာ Notification မရပါဘူး။";
        return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
        alarmStatus.textContent = "✅ Alarm ဖွင့်ပြီးပါပြီ။ သတိပေးချက်များ ရလာပါလိမ့်မယ်။";
        scheduleNotifications();
    } else {
        alarmStatus.textContent = "❌ Notification ခွင့်ပြုချက် မရပါ။";
    }
});

function scheduleNotifications() {
    const now = new Date();
    const items = document.querySelectorAll("#routineList li");

    items.forEach(item => {
        const timeStr = item.getAttribute("data-time");
        const [h, m] = timeStr.split(":").map(Number);
        const target = new Date();
        target.setHours(h, m, 0, 0);

        if (target > now) {
            const diff = target - now;
            setTimeout(() => {
                new Notification("⏰ အချိန်တန်ပါပြီ", {
                    body: item.textContent,
                });
            }, diff);
        }
    });
}

// 5. Notes
const notesArea = document.getElementById("notesArea");
const saveNotesBtn = document.getElementById("saveNotesBtn");
const notesStatus = document.getElementById("notesStatus");

notesArea.value = localStorage.getItem("study_notes") || "";
saveNotesBtn.addEventListener("click", () => {
    localStorage.setItem("study_notes", notesArea.value);
    notesStatus.textContent = "✅ သိမ်းပြီးပါပြီ";
    setTimeout(() => notesStatus.textContent = "", 2000);
});

// 6. Pomodoro Timer
let timeLeft = 25 * 60;
let timerInterval = null;
const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

startTimerBtn.addEventListener("click", () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("အနားယူချိန် ရောက်ပါပြီ! ၅ မိနစ် အနားယူပါ။");
        }
    }, 1000);
});

resetTimerBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
});

updateTimerDisplay();
