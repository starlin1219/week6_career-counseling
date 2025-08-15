import "./assets/scss/all.scss";
import "bootstrap/dist/js/bootstrap.min.js";

// 初始化 AOS
AOS.init({
    // ─── 全域設定 ───
    disable: false, // 何時停用 AOS：可填 'phone' / 'tablet' / 'mobile'，或直接給布林值、表達式、函式
    startEvent: "DOMContentLoaded", // AOS 什麼事件被觸發時才開始初始化
    initClassName: "aos-init", // 元素在初始化完成後會先加上的類名
    animatedClassName: "aos-animate", // 動畫正式啟動時套用的類名
    useClassNames: false, // 若設為 true，會把 `data-aos` 的值做為類名，在滾動時一併加上
    disableMutationObserver: false, // 是否關閉 MutationObserver 自動偵測 DOM 變動（進階）
    debounceDelay: 50, // 視窗尺寸改變時的 debounce 間隔（毫秒）
    throttleDelay: 99, // 滾動事件的 throttle 間隔（毫秒）

    // ─── 可用 `data-aos-*` 覆寫的項目 ───
    offset: 150, // 觸發動畫時，元素與視窗的距離（px）// 建議 120~150
    delay: 0, // 動畫延遲 0–3000 ms，步進 50 ms
    duration: 500, // 動畫時長 0–3000 ms，步進 50 ms // 建議 400~800
    easing: "ease", // 動畫預設 easing 函式
    once: true, // true 表示動畫只在第一次向下滾動時播放
    mirror: true, // true 表示滾過元素後向上滑回可再次播放（鏡像效果）
    anchorPlacement: "top-bottom", // 判定元素相對視窗的位置來觸發動畫，例如 'top-bottom' 代表元素頂端到視窗底端
});

// 下拉選單設定
document.querySelectorAll(".dropdown-item").forEach((item) => {
    item.addEventListener("click", function (e) {
        e.preventDefault(); // 防止跳轉

        // 找到這個選單的父層 dropdown
        const dropdown = this.closest(".dropdown");

        // 找到該 dropdown 裡的按鈕與隱藏欄位
        const btn = dropdown.querySelector("button");
        const hiddenInput = dropdown.querySelector('input[type="hidden"]');

        // 更新按鈕文字與隱藏欄位的值
        btn.textContent = this.textContent;
        hiddenInput.value = this.textContent;
    });
});

// 表單驗證
// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
    "use strict";

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    var forms = document.querySelectorAll(".needs-validation");

    // Loop over them and prevent submission
    Array.prototype.slice.call(forms).forEach(function (form) {
        form.addEventListener(
            "submit",
            function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }

                form.classList.add("was-validated");
            },
            false
        );
    });
})();

// 密碼顯示隱藏切換
document.querySelectorAll('[data-toggle="password"]').forEach((btn) => {
    const targetSelector = btn.getAttribute("data-target");
    const input = document.querySelector(targetSelector);
    if (!input) return;

    btn.addEventListener("click", () => {
        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        btn.textContent = isHidden ? "visibility" : "visibility_off";
        btn.setAttribute("aria-pressed", isHidden ? "true" : "false");
        btn.setAttribute("aria-label", isHidden ? "隱藏密碼" : "顯示密碼");
    });
});

// 輪播
const storySwiper = new Swiper(".story-swiper", {
    autoHeight: false, // 關閉自動高度
    spaceBetween: 16,
    slidesPerView: 1.1,

    breakpoints: {
        992: {
            spaceBetween: 24,
            slidesPerView: 2,
        },
    },
});

const progressSwiper = new Swiper(".progress-swiper", {
    spaceBetween: 16,
    slidesPerView: "auto",

    breakpoints: {
        768: {
            spaceBetween: 24,
        },
    },
});

const partnerSwiper = new Swiper(".partner-swiper", {
    spaceBetween: 24,
    slidesPerView: "auto",
});
