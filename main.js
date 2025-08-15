import "./assets/scss/all.scss";
import "bootstrap/dist/js/bootstrap.min.js";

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
