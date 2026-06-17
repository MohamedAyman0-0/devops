
// دالة بتغير الكلمة وشكلها أول ما تدوس عليها
function change() {
    let word = document.getElementById('status');
    
    // لو الكلمة مستقر خليها خطر، والعكس صحيح
    if (word.innerText === "السيرفر: مستقر 🟢") {
        word.innerText = "هناك مشكلة في الـ BGP! 🔴";
        word.style.color = "#ff4757";
        word.style.borderColor = "#ff4757";
    } else {
        word.innerText = "السيرفر: مستقر 🟢";
        word.style.color = "#00ff00";
        word.style.borderColor = "#00ff00";
    }
}