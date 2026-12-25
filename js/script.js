// HTML要素の取得
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");
const navigationLinks = navigation.querySelectorAll("a");

// メニューの開閉状態を設定
function setMenuOpen(isOpen) {
    navigation.classList.toggle("is-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "メニューを閉じる" : "メニューを開く"
    );
}

// ハンバーガーボタンのクリック
menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.contains("is-open");
    setMenuOpen(!isOpen);
});

// ナビゲーションリンクのクリック
navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setMenuOpen(false);
    });
});

// メニュー外側のクリック
document.addEventListener("click", (event) => {
    if (
        !menuToggle.contains(event.target) &&
        !navigation.contains(event.target)
    ) {
        setMenuOpen(false);
    }
});