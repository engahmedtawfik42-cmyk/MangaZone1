// مصفوفة (Array) لتخزين المنتجات المضافة في السلة
let cart = [];

// دالة لفتح وإغلاق القائمة الجانبية للسلة
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('open');
}

// دالة لإضافة المنتجات إلى السلة
function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCartUI();
}

// دالة لتحديث واجهة مستخدم السلة بالأرقام والأسماء الجديدة
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // تحديث رقم شارة السلة في الهيدر
    cartCount.innerText = cart.length;
    
    // مسح المحتوى القديم في السلة لبنائه من جديد
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">السلة فارغة حالياً.</p>';
        cartTotal.innerText = '0';
        return;
    }
    
    let total = 0;
    
    // التكرار على كل المنتجات في المصفوفة وعرضها
    cart.forEach((item, index) => {
        total += item.price;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <h4 style="font-size: 14px;">${item.name}</h4>
                <small style="color: #8ba870; font-weight: bold;">${item.price} جنيه</small>
            </div>
            <i class="fas fa-trash-alt" style="color: #ff4d4d; cursor: pointer;" onclick="removeFromCart(${index})"></i>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    // تحديث إجمالي الحساب
    cartTotal.innerText = total;
}

// دالة لحذف منتج من السلة عند الضغط على أيقونة سلة المهملات
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// دالة التعامل مع إرسال فورم "تواصل معنا"
function handleContactSubmit(event) {
    event.preventDefault(); // منع الصفحة من إعادة التحميل الافتراضية
    
    const name = document.getElementById('contactName').value;
    
    // إظهار تنبيه تفاعلي شيك للأوتاكو
    alert(`شكراً لتواصلك معنا يا ${name}! تم استلام رسالتك بنجاح وسيرد عليك فريق Manga Zone في أقرب وقت. 🦊✨`);
    
    // تفريغ المدخلات بعد الإرسال الناجح
    document.getElementById('contactForm').reset();
}

// كود إضافي ذكي لتحديث التبويب النشط (Active Link) في الهيدر أثناء السكول بالماوس
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.store-section');
    const navItems = document.querySelectorAll('.nav-item');
    
    let currentSectionId = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 120) {
            currentSectionId = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
            item.classList.add('active');
        }
    });
});