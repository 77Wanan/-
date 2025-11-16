document.addEventListener('DOMContentLoaded', function() {
    const categories = document.querySelectorAll('.category');

    categories.forEach(category => {
       category.addEventListener('click', function() {
            const categoryText = this.textContent.trim();
            alert(`您点击了 ${categoryText}`); // 这里可以替换为更复杂的逻辑，比如页面跳转跳或显示详细信息
        });
    });
});
