// ================ script.js ================
// كلمة المرور للدخول للوحة التحكم
const ADMIN_PASSWORD = "osama0963501406";

// ========== التنقل بين الصفحات ==========
function selectGender(gender) {
    document.getElementById('mainPage').style.display = 'none';
    document.getElementById('manPage').style.display = gender === 'man' ? 'block' : 'none';
    document.getElementById('womanPage').style.display = gender === 'woman' ? 'block' : 'none';
    document.getElementById('paymentPage').style.display = 'none';
}

function goBackHome() {
    document.getElementById('mainPage').style.display = 'block';
    document.getElementById('manPage').style.display = 'none';
    document.getElementById('paymentPage').style.display = 'none';
    document.getElementById('womanPage').style.display = 'none';
}

// ========== دالة النسخ ==========
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("✅ تم النسخ بنجاح: " + text);
    });
}

// ========== إدارة بيانات الرجال ==========
function saveManData(data) {
    let allData = JSON.parse(localStorage.getItem('allMenData')) || [];
    let newRecord = { ...data, id: Date.now(), timestamp: new Date().toLocaleString('ar-EG') };
    allData.push(newRecord);
    localStorage.setItem('allMenData', JSON.stringify(allData));
}

function getMenData() {
    return JSON.parse(localStorage.getItem('allMenData')) || [];
}

function clearMenData() {
    if (confirm('⚠️ هل أنت متأكد من مسح جميع بيانات الرجال؟')) {
        localStorage.removeItem('allMenData');
        alert('✅ تم مسح بيانات الرجال');
        updateStats();
        document.getElementById('menDataDisplay').style.display = 'none';
    }
}

function viewMenData() {
    let allData = getMenData();
    if (allData.length === 0) { alert("📭 لا توجد بيانات رجال مسجلة."); return; }
    let html = '<h4 style="color:#fbbf24; text-align:center;">📋 قائمة الرجال</h4><table><thead><tr>';
    html += '<th>#</th><th>الاسم</th><th>العمر</th><th>الطول</th><th>البشرة</th><th>الحالة</th><th>الهاتف</th><th>المدينة</th>';
    html += '<th>العمر المطلوب</th><th>الطول المطلوب</th><th>بشرة مطلوبة</th><th>حالة مطلوبة</th>';
    html += '<th>جاهزية</th><th>السرية</th><th>أول مرة</th><th>السفر</th><th>وقت التسجيل</th></tr></thead><tbody>';
    allData.forEach((d, i) => {
        html += `<tr><td>${i+1}</td><td>${d.name}</td><td>${d.age}</td><td>${d.height}</td>
            <td>${d.skin}</td><td>${d.marital}</td><td>${d.phone}</td><td>${d.city}</td>
            <td>${d.targetAge}</td><td>${d.targetHeight}</td><td>${d.targetSkin}</td><td>${d.targetMarital}</td>
            <td>${d.ready || '-'}</td><td>${d.privacy || '-'}</td><td>${d.firstTime || '-'}</td><td>${d.travel || '-'}</td>
            <td>${d.timestamp}</td></tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('menDataDisplay').innerHTML = html;
    document.getElementById('menDataDisplay').style.display = 'block';
}

function downloadMenJSON() {
    let allData = getMenData();
    if (allData.length === 0) { alert('لا توجد بيانات'); return; }
    let dataStr = JSON.stringify(allData, null, 2);
    let link = document.createElement('a');
    link.setAttribute('href', 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr));
    link.setAttribute('download', `men_data_${new Date().toISOString()}.json`);
    link.click();
    alert('✅ تم التحميل');
}

function exportMenCSV() {
    let allData = getMenData();
    if (allData.length === 0) { alert('لا توجد بيانات'); return; }
    const headers = ['الاسم', 'العمر', 'الطول', 'البشرة', 'الحالة', 'الهاتف', 'المدينة', 'العمر_مطلوب', 'الطول_مطلوب', 'بشرة_مطلوبة', 'حالة_مطلوبة', 'جاهزية', 'السرية', 'أول_مرة', 'السفر', 'وقت_التسجيل'];
    const rows = allData.map(d => [
        d.name, d.age, d.height, d.skin, d.marital, d.phone, d.city,
        d.targetAge, d.targetHeight, d.targetSkin, d.targetMarital,
        d.ready || '-', d.privacy || '-', d.firstTime || '-', d.travel || '-', d.timestamp
    ]);
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `men_data_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert('✅ تم التصدير');
}

// ========== إدارة بيانات النساء ==========
function saveWomanData(data) {
    let allData = JSON.parse(localStorage.getItem('allWomenData')) || [];
    let newRecord = { ...data, id: Date.now(), timestamp: new Date().toLocaleString('ar-EG') };
    allData.push(newRecord);
    localStorage.setItem('allWomenData', JSON.stringify(allData));
}

function getWomenData() {
    return JSON.parse(localStorage.getItem('allWomenData')) || [];
}

function clearWomenData() {
    if (confirm('⚠️ هل أنت متأكد من مسح جميع بيانات النساء؟')) {
        localStorage.removeItem('allWomenData');
        alert('✅ تم مسح بيانات النساء');
        updateStats();
        document.getElementById('womenDataDisplay').style.display = 'none';
    }
}

function viewWomenData() {
    let allData = getWomenData();
    if (allData.length === 0) { alert("📭 لا توجد بيانات نساء مسجلة."); return; }
    let html = '<h4 style="color:#fbbf24; text-align:center;">📋 قائمة النساء</h4><table><thead><tr>';
    html += '<th>#</th><th>الاسم</th><th>العمر</th><th>الطول</th><th>البشرة</th><th>الحالة</th><th>الهاتف</th><th>المدينة</th><th>الموافقة</th><th>وقت التسجيل</th></tr></thead><tbody>';
    allData.forEach((d, i) => {
        html += `<tr><td>${i+1}</td><td>${d.name}</td><td>${d.age}</td><td>${d.height}</td>
            <td>${d.skin}</td><td>${d.marital}</td><td>${d.phone}</td><td>${d.city}</td>
            <td>${d.accept}</td><td>${d.timestamp}</td></tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('womenDataDisplay').innerHTML = html;
    document.getElementById('womenDataDisplay').style.display = 'block';
}

function downloadWomenJSON() {
    let allData = getWomenData();
    if (allData.length === 0) { alert('لا توجد بيانات'); return; }
    let dataStr = JSON.stringify(allData, null, 2);
    let link = document.createElement('a');
    link.setAttribute('href', 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr));
    link.setAttribute('download', `women_data_${new Date().toISOString()}.json`);
    link.click();
    alert('✅ تم التحميل');
}

function exportWomenCSV() {
    let allData = getWomenData();
    if (allData.length === 0) { alert('لا توجد بيانات'); return; }
    const headers = ['الاسم', 'العمر', 'الطول', 'البشرة', 'الحالة', 'الهاتف', 'المدينة', 'الموافقة', 'وقت_التسجيل'];
    const rows = allData.map(d => [d.name, d.age, d.height, d.skin, d.marital, d.phone, d.city, d.accept, d.timestamp]);
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `women_data_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert('✅ تم التصدير');
}

// ========== إدارة الإيصالات (مع الصور) ==========
function saveReceipt(data) {
    let allReceipts = JSON.parse(localStorage.getItem('allReceipts')) || [];
    let newRecord = { ...data, id: Date.now(), timestamp: new Date().toLocaleString('ar-EG') };
    allReceipts.push(newRecord);
    localStorage.setItem('allReceipts', JSON.stringify(allReceipts));
}

function getReceipts() {
    return JSON.parse(localStorage.getItem('allReceipts')) || [];
}

function clearReceipts() {
    if (confirm('⚠️ هل أنت متأكد من مسح جميع الإيصالات؟')) {
        localStorage.removeItem('allReceipts');
        alert('✅ تم مسح الإيصالات');
        document.getElementById('receiptsDataDisplay').style.display = 'none';
        updateStats();
    }
}

function viewReceipts() {
    let allData = getReceipts();
    if (allData.length === 0) { alert("📭 لا توجد إيصالات مسجلة."); return; }
    let html = '<h4 style="color:#fbbf24; text-align:center;">🧾 قائمة الإيصالات</h4><table><thead><tr>';
    html += '<th>#</th><th>المبلغ</th><th>نوع الطلب</th><th>صورة الإيصال</th><th>وقت الإرسال</th></tr></thead><tbody>';
    allData.forEach((d, i) => {
        html += `<tr><td>${i+1}</td><td>${d.amount} جنيه</td><td>${d.type}</td>
            <td><img src="${d.receiptImage}" alt="إيصال" style="max-width:80px;max-height:80px;border-radius:8px;"></td>
            <td>${d.timestamp}</td></tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('receiptsDataDisplay').innerHTML = html;
    document.getElementById('receiptsDataDisplay').style.display = 'block';
}

// ========== لوحة التحكم ==========
document.getElementById('whaleAdminBtn').addEventListener('click', function() {
    let password = prompt("🔐 أدخل كلمة المرور للدخول إلى لوحة التحكم:");
    if (password === ADMIN_PASSWORD) {
        openAdminPanel();
    } else if (password !== null) {
        alert("❌ كلمة المرور غير صحيحة. الوصول مرفوض.");
    }
});

function openAdminPanel() {
    document.getElementById('adminPanel').style.display = 'block';
    updateStats();
}

function closeAdminPanel() {
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('womenDataDisplay').style.display = 'none';
    document.getElementById('menDataDisplay').style.display = 'none';
    document.getElementById('receiptsDataDisplay').style.display = 'none';
}

function updateStats() {
    let women = getWomenData();
    let men = getMenData();
    let receipts = getReceipts();
    document.getElementById('statsBox').innerHTML =
        `👩 النساء: ${women.length} &nbsp;|&nbsp; 👨 الرجال: ${men.length} &nbsp;|&nbsp; 🧾 الإيصالات: ${receipts.length}<br>
         📅 آخر إيصال: ${receipts.length > 0 ? receipts[receipts.length-1].timestamp : 'لا يوجد'}`;
}

function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.admin-tabs button').forEach(el => el.classList.remove('active'));
    if (tab === 'women') {
        document.getElementById('tabWomen').classList.add('active');
        document.querySelector('.admin-tabs button:nth-child(1)').classList.add('active');
    } else if (tab === 'men') {
        document.getElementById('tabMen').classList.add('active');
        document.querySelector('.admin-tabs button:nth-child(2)').classList.add('active');
    } else {
        document.getElementById('tabReceipts').classList.add('active');
        document.querySelector('.admin-tabs button:nth-child(3)').classList.add('active');
    }
}

// ========== معالجة نموذج الرجل ==========
document.getElementById('manForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let manData = {
        name: document.getElementById('manFullname').value,
        age: document.getElementById('manAge').value,
        height: document.getElementById('manHeight').value,
        skin: document.getElementById('manSkin').value,
        marital: document.getElementById('manMaritalStatus').value,
        phone: document.getElementById('manPhone').value,
        city: document.getElementById('manCity').value,
        targetAge: document.getElementById('manTargetAge').value,
        targetHeight: document.getElementById('manTargetHeight').value,
        targetSkin: document.getElementById('manTargetSkin').value,
        targetMarital: document.getElementById('manTargetMaritalStatus').value,
        conditions: document.getElementById('manExtraConditions').value,
        ready: document.querySelector('input[name="manReady"]:checked').value,
        privacy: document.querySelector('input[name="manPrivacy"]:checked').value,
        firstTime: document.querySelector('input[name="manFirstTime"]:checked').value,
        travel: document.querySelector('input[name="manTravel"]:checked').value
    };
    saveManData(manData);
    document.getElementById('manPage').style.display = 'none';
    document.getElementById('paymentPage').style.display = 'block';
    this.reset();
});

function skipManConditions() {
    document.getElementById('manExtraConditions').value = "لا توجد شروط إضافية";
    alert("✅ تم تخطي الشروط الإضافية");
}

// ========== معالجة نموذج المرأة ==========
document.getElementById('womanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let womanData = {
        name: document.getElementById('womanFullname').value,
        age: document.getElementById('womanAge').value,
        height: document.getElementById('womanHeight').value,
        skin: document.getElementById('womanSkin').value,
        marital: document.getElementById('womanMaritalStatus').value,
        phone: document.getElementById('womanPhone').value,
        city: document.getElementById('womanCity').value,
        accept: document.querySelector('input[name="womanAccept"]:checked').value
    };
    saveWomanData(womanData);
    document.getElementById('womanForm').style.display = 'none';
    document.getElementById('womanSuccess').style.display = 'block';
    this.reset();
    alert("✅ تم تسجيل بياناتك بنجاح. سيتم التواصل معك قريباً.");
});

// ========== الدفع مع حفظ الإيصال ==========
let selectedAmount = 0;
let selectedType = '';

function selectPayment(type) {
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    if (type === 'normal') {
        selectedAmount = 35000;
        selectedType = 'طلب عادي';
        document.querySelector('.payment-option:first-child').classList.add('selected');
    } else {
        selectedAmount = 40000;
        selectedType = 'طلب مستعجل';
        document.querySelector('.payment-option:last-child').classList.add('selected');
    }
    document.getElementById('amountDisplay').innerText = 'المبلغ المطلوب: ' + selectedAmount + ' جنيه سوداني';
    document.getElementById('accountBox').style.display = 'block';
}

function submitPayment() {
    let file = document.getElementById('receipt').files[0];
    if (!file || selectedAmount === 0) {
        alert('الرجاء اختيار طريقة الدفع ورفع الإيصال أولاً');
        return;
    }
    let reader = new FileReader();
    reader.onload = function(e) {
        // حفظ الإيصال مع الصورة
        let receiptData = {
            amount: selectedAmount,
            type: selectedType,
            receiptImage: e.target.result // الصورة كـ Base64
        };
        saveReceipt(receiptData);
        
        document.getElementById('accountBox').style.display = 'none';
        document.getElementById('paymentOptions').style.display = 'none';
        document.getElementById('successMsg').style.display = 'block';
        setTimeout(() => {
            alert("📱 سيصلك إشعار واتساب خلال دقيقة لتحديد مكان المقابلة.");
        }, 1000);
    };
    reader.readAsDataURL(file);
}