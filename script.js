// 初始化購物車數量
let cartTotal = 0;
let cartItems = [];

// 加入購物車功能
function addToCart(productName) {
    cartTotal++;
    cartItems.push(productName);
    
    // 更新頁面顯示
    const countElement = document.getElementById('cartCount');
    countElement.textContent = cartTotal;
    
    // 添加動畫效果 (簡單的放大縮小)
    countElement.style.transform = "scale(1.5)";
    setTimeout(() => {
        countElement.style.transform = "scale(1)";
    }, 200);

    // 提示用戶 (實際專案可以使用 Toast 或是 Modal)
    alert(`已將【${productName}】加入購物車！\n目前購物車內有 ${cartTotal} 件商品。`);
}

// 顯示購物車內容 (簡單版)
function showCart() {
    if (cartTotal === 0) {
        alert("購物車是空的，快去選購靈魂裝備吧！");
    } else {
        let itemsList = cartItems.join("\n- ");
        alert(`您的購物車包含：\n- ${itemsList}\n\n請前往結帳頁面 (功能開發中)`);
    }
}

// 滾動到產品區
function scrollToProducts() {
    document.getElementById('products-container').scrollIntoView({ 
        behavior: 'smooth' 
    });
}
