// هذا الملف ينشئ صور placeholder ديناميكية للصور الناقصة
// يمكن استخدامه في الفروع الأمامية

function createPlaceholderImage(text, width = 300, height = 200) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // خلفية متدرجة
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // إضافة نمط
    ctx.strokeStyle = '#ff6b00';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    
    // النص
    ctx.fillStyle = '#00ffff';
    ctx.font = 'bold 20px Cairo';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // رسم النص بخطين
    const textLines = text.split('\n');
    const lineHeight = 30;
    const startY = height / 2 - (textLines.length - 1) * lineHeight / 2;
    
    textLines.forEach((line, i) => {
        ctx.fillText(line, width / 2, startY + i * lineHeight);
    });
    
    return canvas.toDataURL('image/png');
}

// معلومات البروتين والكالوريز الموثقة
const dishesNutritionInfo = {
    'بلطي': 'بروتين: 22g | سعرات: 120cal | أوميجا-3: عالي',
    'بوري': 'بروتين: 20g | سعرات: 110cal | معادن: غني',
    'دنيس': 'بروتين: 24g | سعرات: 140cal | فيتامين د: عالي',
    'قاروص': 'بروتين: 26g | سعرات: 150cal | صحة القلب: ممتاز',
    'هامور': 'بروتين: 25g | سعرات: 155cal | معادن: غني',
    'شعور': 'بروتين: 23g | سعرات: 130cal | مفيد جداً',
    'مرجان': 'بروتين: 21g | سعرات: 115cal | خفيف',
    'قشر_بياض': 'بروتين: 27g | سعرات: 145cal | ممتاز',
    'لوت': 'بروتين: 28g | سعرات: 160cal | نخبة',
    'ناجل': 'بروتين: 24g | سعرات: 135cal | لذيذ',
    'شريفة': 'بروتين: 22g | سعرات: 120cal | طازج',
    'وقار': 'بروتين: 25g | سعرات: 140cal | منعش',
    'باربوني': 'بروتين: 21g | سعرات: 110cal | فريش',
    'ماكارونا': 'بروتين: 19g | سعرات: 105cal | خفيف',
    'كابوريا': 'بروتين: 18g | سعرات: 100cal | فاخر',
    'ثعبان البحر': 'بروتين: 23g | سعرات: 180cal | غني جداً',
    'بلح البحر': 'بروتين: 24g | سعرات: 170cal | فريش',
    'بطارخ': 'بروتين: 28g | سعرات: 220cal | نخبة',
    'كابوريا لحم': 'بروتين: 20g | سعرات: 95cal | ناعم',
    'سبيط': 'بروتين: 25g | سعرات: 140cal | لين',
    'جمبري لحم': 'بروتين: 24g | سعرات: 99cal | ممتاز',
    'جمبري قشر': 'بروتين: 22g | سعرات: 95cal | فريش',
    'كفتة جمبري': 'بروتين: 25g | سعرات: 130cal | لذيذ',
    'فيليه قشر بياض': 'بروتين: 30g | سعرات: 110cal | صحي',
    'فيليه بلطي': 'بروتين: 25g | سعرات: 100cal | خفيف',
    'فيليه وقار': 'بروتين: 32g | سعرات: 140cal | نخبة',
    'وجبة جمبري وسبيط': 'بروتين: 28g | سعرات: 200cal | متكاملة',
    'أرز جمبري': 'بروتين: 15g | سعرات: 250cal | مشبعة',
    'أرز سي فود': 'بروتين: 20g | سعرات: 280cal | فاخرة',
    'وجبة سوبر': 'بروتين: 35g | سعرات: 300cal | شاملة',
};
