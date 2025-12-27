// وظيفة تبديل اللغة فقط
function setLanguage(lang) {
    const isRtl = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    document.querySelectorAll('.lang-text').forEach(element => {
        const arText = element.getAttribute('data-ar');
        const enText = element.getAttribute('data-en');
        element.textContent = lang === 'ar' ? arText : enText;
    });

    document.getElementById('lang-ar').classList.toggle('active', isRtl);
    document.getElementById('lang-en').classList.toggle('active', !isRtl);
}

// تهيئة الموقع عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    // إعداد أزرار تبديل اللغة
    document.getElementById('lang-ar').addEventListener('click', () => setLanguage('ar'));
    document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
    
    // تحميل اللغة الافتراضية (العربية)
    setLanguage('ar');
});
