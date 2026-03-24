const breakfastOptions = ["귀리죽과 과일", "그릭 요거트와 견과류", "스크램블 에그와 야채"];
const lunchOptions = ["닭가슴살 샐러드", "퀴노아 볼과 검은콩, 옥수수", "연어와 구운 야채"];
const dinnerOptions = ["렌틸콩 수프", "현미밥과 두부, 브로콜리", "구운 고구마와 칠리"];
const workoutOptions = ["30분간 빠르게 걷기", "20분간 맨몸 운동 (스쿼트, 푸시업, 런지)", "15분간 스트레칭 또는 요가"];

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

document.addEventListener("DOMContentLoaded", function() {
    document.querySelector("#breakfast p").textContent = getRandomItem(breakfastOptions);
    document.querySelector("#lunch p").textContent = getRandomItem(lunchOptions);
    document.querySelector("#dinner p").textContent = getRandomItem(dinnerOptions);
    document.querySelector(".workout-card p").textContent = getRandomItem(workoutOptions);
});