// =====================================================
// SkinMatch store - simple Vanilla JavaScript
// The website interface is Arabic only.
// =====================================================

// ---------- 1. PRODUCTS DATA ----------
// Every product is an object. All products are stored in the "products" array.
var products = [];

// Small helper that builds the image link from a photo id
function photo(id) {
  return (id.indexOf("images/") === 0 || id.indexOf("http") === 0) ? id : "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=600&q=80";
}

// Small helper that adds one product to the array.
// category: skincare / makeup / hairbody
// role: cleanser / moisturizer / serum / sunscreen (used by the skin analysis, "" if not used)
// skins: skin types this product suits (oily, dry, combo, normal)
// tags: "featured" and/or "best"
function addProduct(id, name, brand, category, type, price, oldPrice, photoId, desc, how, role, skins, tags) {
  var product = {
    id: id,
    name: name,
    brand: brand,
    category: category,
    type: type,
    price: price,
    oldPrice: oldPrice,   // 0 means no offer
    image: photo(photoId),
    desc: desc,
    how: how,
    role: role,
    skins: skins,
    tags: tags
  };
  products.push(product);
}

// ----- Skincare -----
addProduct(1, "غسول رغوي للوجه", "CeraVe", "skincare", "غسول", 69, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/c/e/cerave-foaming-cleanser-normal-to-oily-skin-236ml_2.jpg",
  "غسول رغوي لطيف ينظف الزيوت الزائدة دون أن يجفف البشرة.",
  "ضعي كمية صغيرة على بشرة مبللة، دلكي بلطف ثم اشطفي بالماء. استخدميه صباحاً ومساءً.", "cleanser", "oily,combo", "featured best");
addProduct(2, "غسول مرطب للوجه", "CeraVe", "skincare", "غسول", 65, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/c/e/cerave-hydrating-cleanser-normal-to-dry-skin-473ml_1.jpg",
  "غسول كريمي يحافظ على رطوبة البشرة الجافة والعادية.",
  "دلكي الوجه بكمية صغيرة على بشرة مبللة ثم اشطفيه بالماء الفاتر.", "cleanser", "dry,normal", "");
addProduct(3, "كريم مرطب للوجه والجسم", "CeraVe", "skincare", "مرطب", 89, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/c/e/cerave-moisturizing-lotion-dry-to-very-dry-skin-1l_2.jpg",
  "كريم غني يمنح ترطيباً عميقاً يدوم طوال اليوم للبشرة الجافة.",
  "ضعي طبقة رقيقة على الوجه بعد التنظيف والسيروم صباحاً ومساءً.", "moisturizer", "dry", "best");
addProduct(4, "مرطب توليريان", "La Roche-Posay", "skincare", "مرطب", 105, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/l/a/la-roche-posay-toleriane-caring-wash-400ml_1.jpg",
  "مرطب لطيف مناسب للبشرة الحساسة والعادية، خالٍ من العطور.",
  "ضعيه على الوجه والرقبة بعد تنظيف البشرة، مرتين يومياً.", "moisturizer", "normal", "featured");
addProduct(5, "جل مرطب مائي", "Neutrogena", "skincare", "مرطب", 75, 95, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/n/e/neutrogena-hydro-boost-gel-cream-50ml.png",
  "جل خفيف مائي يرطب البشرة الدهنية والمختلطة دون إحساس بالثقل.",
  "وزعي كمية صغيرة على الوجه بعد التنظيف صباحاً ومساءً.", "moisturizer", "oily,combo", "");
addProduct(6, "سيروم نياسيناميد", "The Ordinary", "skincare", "سيروم", 55, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/t/h/the-ordinary-niacinamide-10-zinc-1-30ml.jpg",
  "سيروم يساعد على تقليل اللمعة وتحسين مظهر المسام.",
  "ضعي بضع قطرات على وجه نظيف صباحاً، ثم ضعي المرطب فوقها.", "serum", "oily,combo", "featured best");
addProduct(7, "سيروم حمض الهيالورونيك", "The Ordinary", "skincare", "سيروم", 59, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/t/h/the-ordinary-hyaluronic-acid-2-b5-serum-60ml.jpg",
  "سيروم مرطب يمنح البشرة نضارة وامتلاءً ويناسب البشرة الجافة.",
  "ضعيه على بشرة رطبة قليلاً ثم أغلقي الترطيب بالكريم.", "serum", "dry,normal", "best");
addProduct(8, "سيروم فيتامين سي", "The Ordinary", "skincare", "سيروم", 62, 79, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKSaOmoABmZhj3LkTSjBbz8WuACD1JqDx2-WcjA2v4bQ&s=10",
  "سيروم يساعد على إشراق البشرة وتوحيد مظهرها.",
  "استخدميه صباحاً قبل المرطب وواقي الشمس.", "serum", "normal", "");
addProduct(9, "سيروم ريتينول", "The Ordinary", "skincare", "سيروم", 69, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/t/h/the-ordinary-retinol-0-2-in-squalane-30ml.jpg",
  "سيروم ليلي يساعد على تحسين ملمس البشرة ومظهر الخطوط الدقيقة.",
  "استخدميه مساءً فقط، ابدئي مرتين أسبوعياً، وضعي واقي الشمس نهاراً.", "", "normal", "");
addProduct(10, "كريم العيون", "COSRX", "skincare", "كريم عيون", 95, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj9wFfh1cYP1y9NfMW_QDYa7IjXR84vAyUzZQDUPj-Yw&s=10",
  "كريم خفيف يرطب المنطقة الحساسة حول العينين.",
  "ضعي كمية بحجم حبة الأرز حول العين بالتربيت بأطراف الأصابع.", "", "", "");
addProduct(11, "تونر مهدئ", "COSRX", "skincare", "تونر", 72, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-UtRFFOSSOUexOQpr9IqHOQUy3VKecLeTG8ht7KIMEg&s=10",
  "تونر لطيف يهدئ البشرة ويجهزها لباقي الروتين.",
  "ضعيه على قطنة أو بيديك بعد الغسول وربتي على الوجه.", "", "", "");
addProduct(12, "واقي شمس يومي SPF50", "Beauty of Joseon", "skincare", "واقي شمس", 79, 0, "https://www.caretobeauty.com/cdn-cgi/image/width=1440,height=1200,f=auto/media/catalog/product//b/e/beauty-of-joseon-relief-sun-rice-probiotics-spf50-50ml.jpg",
  "واقي شمس خفيف بملمس مريح يحمي البشرة من أشعة الشمس.",
  "ضعيه كآخر خطوة من روتين الصباح، وأعيدي وضعه كل ساعتين عند التعرض للشمس.", "sunscreen", "dry,normal", "featured best");
addProduct(13, "واقي شمس أنثيليوس", "La Roche-Posay", "skincare", "واقي شمس", 115, 135, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS7vX2sHY3RTVCHrUnEJcl8VOP63RMci6rYTWetHunTA&s=10",
  "واقي شمس بملمس جاف غير دهني مناسب للبشرة الدهنية.",
  "ضعي كمية كافية على الوجه والرقبة قبل الخروج بـ 15 دقيقة.", "sunscreen", "oily,combo", "");
addProduct(14, "واقي شمس للوجه", "Neutrogena", "skincare", "واقي شمس", 69, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/n/e/neutrogena-ultra-sheer-invisible-fluid-sunscreen-spf50-50ml.jpg",
  "حماية يومية خفيفة تناسب مختلف أنواع البشرة.",
  "ضعيه على الوجه كل صباح بعد المرطب.", "sunscreen", "normal,combo,oily,dry", "");
addProduct(15, "ماسك الوجه المرطب", "COSRX", "skincare", "ماسك", 45, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMH_66sgNxTjhI2HlZInEIORd4N4yTKvXncWBK9A19Xw&s=10",
  "ماسك يمنح البشرة ترطيباً سريعاً ومظهراً منتعشاً.",
  "ضعيه على وجه نظيف لمدة 15 دقيقة ثم أزيليه وربتي على البشرة.", "", "", "");
addProduct(16, "مقشر للوجه", "The Ordinary", "skincare", "مقشر للوجه", 58, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFNyVmmbR3cO7vSAiNjEOR9e-AyiFXDSNBxo075f_u1g&s=10",
  "مقشر كيميائي لطيف يساعد على تجديد سطح البشرة.",
  "استخدميه مرة أو مرتين أسبوعياً مساءً ثم اشطفيه حسب التعليمات.", "", "", "");
addProduct(17, "ماء ميسيلار", "La Roche-Posay", "skincare", "ماء ميسيلار", 68, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEgn3bk4zmqhorpX8XC93naAyWzrWYQs17jU8oUI19Q&s=10",
  "ماء ميسيلار يزيل المكياج والشوائب بلطف.",
  "اسكبيه على قطنة وامسحي الوجه والعينين برفق.", "", "", "");

// ----- Makeup -----
addProduct(18, "كريم أساس بتغطية متوسطة", "Maybelline", "makeup", "كريم أساس", 62, 0, "https://www.caretobeauty.com/cdn-cgi/image/w=590,h=590,sharpen=1,f=auto/media/catalog/product/m/a/maybelline-fit-me-matte-poreless-foundation-115-ivory-30ml-new.jpg",
  "كريم أساس بتغطية متوسطة يعطي مظهراً طبيعياً.",
  "وزعيه على الوجه بالإسفنجة أو الفرشاة بدءاً من منتصف الوجه.", "", "", "featured");
addProduct(19, "كونسيلر للهالات", "L'Oréal", "makeup", "كونسيلر", 55, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdFxZUKCooTKpmE1_mJruKXkpx96Sxzx_AydiY0VXbyw&s=10",
  "كونسيلر يخفي الهالات والعيوب بتغطية جيدة.",
  "ضعي نقاطاً صغيرة تحت العين وامزجيها بالإسفنجة.", "", "", "");
addProduct(20, "ماسكارا لحجم الرموش", "Maybelline", "makeup", "ماسكارا", 48, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp4KCa6IIvhDvFCFwlYJg5OIUSqKFRT9jUDkLivNO7Xg&s=10",
  "ماسكارا تمنح الرموش كثافة وطولاً.",
  "ابدئي من جذور الرموش وحركي الفرشاة للأعلى.", "", "", "best");
addProduct(21, "بلاشر سائل", "Rare Beauty", "makeup", "بلاشر", 99, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3KxdFR3bCFOQA6o83oMgRohK8IFty8901xfsq8eDyOg&s=10",
  "بلاشر سائل بلون وردي ناعم يمنح الخدين إشراقة.",
  "ضعي نقطة صغيرة على الخدين وامزجيها بأطراف الأصابع.", "", "", "featured");
addProduct(22, "ملمع شفاه", "NYX", "makeup", "ملمع شفاه", 42, 55, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWFWEZFff33aQ1yXX-9Nn0RY1OqZw966ZG9nV8pLBgIg&s=10",
  "ملمع شفاه بلمعة ناعمة وملمس غير لزج.",
  "ضعيه على الشفاه مباشرة أو فوق أحمر الشفاه.", "", "", "");
addProduct(23, "أحمر شفاه كريمي", "L'Oréal", "makeup", "أحمر شفاه", 59, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRj_T7cVn00beP8qs0n2Zuyio_i1qhZLqwHK_snApsew&s=10",
  "أحمر شفاه كريمي بلون غني وملمس مريح.",
  "ارسمي حدود الشفاه ثم املئيها باللون.", "", "", "best");
addProduct(24, "هايلايتر سائل", "Rare Beauty", "makeup", "هايلايتر", 95, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMyApR_v3gpB7tdb3HZf6GXVCeHLksuJT0Q5jVc9Myrg&s=10",
  "هايلايتر يمنح البشرة لمعة ذهبية ناعمة.",
  "ضعيه على أعلى الخدود وجسر الأنف.", "", "", "");
addProduct(25, "سبراي تثبيت المكياج", "NYX", "makeup", "سبراي تثبيت", 65, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXCzBM0HxTGBF0djycEuwbmjyaozi4gUkgaPoR4CBI3Q&s=10",
  "سبراي يثبت المكياج ويمنحه مظهراً متجانساً.",
  "ارشيه على الوجه من مسافة 20 سم بعد الانتهاء من المكياج.", "", "", "");
addProduct(26, "جل الحواجب", "e.l.f.", "makeup", "جل حواجب", 29, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdzsZ-QJqN1E0dNnirmxdlEE4gFHJaK0xXjGRO2Gwp8Q&s",
  "جل شفاف يرتب الحواجب ويثبتها طوال اليوم.",
  "سرحي الحواجب للأعلى بالفرشاة الصغيرة.", "", "", "");
addProduct(27, "برايمر للوجه", "e.l.f.", "makeup", "برايمر", 49, 69, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7HTABAqbG5F4p2Crr7fRa-OsFGLvQ9EFQTtTkq_HetA&s",
  "برايمر يجهز البشرة ويساعد على ثبات الكريم الأساس.",
  "ضعيه بعد المرطب وقبل كريم الأساس.", "", "", "");
addProduct(28, "بودرة الوجه", "NYX", "makeup", "بودرة", 52, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD7JpFn273sRpXHLvSG0SyeSOnHIRKgljwLV2vxtpX-A&s=10",
  "بودرة ناعمة تقلل اللمعة وتثبت المكياج.",
  "طبقيها بفرشاة كبيرة على الوجه بخفة.", "", "", "");

// ----- Hair and body -----
addProduct(29, "زيت الشعر المغذي", "L'Oréal", "hairbody", "زيت شعر", 79, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj0HNbUMXszWnvPud3rg-8j-P8hcZgTFNmD8dre1HwFw&s=10",
  "زيت يمنح الشعر لمعاناً ونعومة ويقلل الهيشان.",
  "ضعي قطرات قليلة على أطراف الشعر المبلل أو الجاف.", "", "", "featured");
addProduct(30, "شامبو مرطب", "L'Oréal", "hairbody", "شامبو", 45, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB_7O2Y2d-9cyN-jkLIyetEK2AEjlvr5jBpSJvJw7sSQ&s=10",
  "شامبو لطيف ينظف الشعر ويحافظ على ترطيبه.",
  "دلكي فروة الرأس بكمية صغيرة ثم اشطفي جيداً.", "", "", "");
addProduct(31, "بلسم للشعر", "L'Oréal", "hairbody", "بلسم", 45, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDeL8NVFRxu2gsVKtFV1FQVwlYjYBdCCA_WBVsOUck_g&s=10",
  "بلسم يفك التشابك ويمنح الشعر نعومة.",
  "ضعيه على أطوال الشعر بعد الشامبو واتركيه دقيقتين ثم اشطفيه.", "", "", "");
addProduct(32, "لوشن مرطب للجسم", "CeraVe", "hairbody", "لوشن جسم", 79, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_-LfZ63GHGcfoLAgkFY_WmpzT2t23BsTzgrXNkEFS1A&s=10",
  "لوشن خفيف سريع الامتصاص يرطب الجسم طوال اليوم.",
  "ضعيه على الجسم بعد الاستحمام ودلكي حتى يمتص.", "", "", "best");
addProduct(33, "مقشر للجسم", "e.l.f.", "hairbody", "مقشر جسم", 39, 0, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1zvlraiwFP9rDAyEUmewTUFwbWj4or7vFM9lebgHRzA&s=10",
  "مقشر للجسم يزيل الجلد الميت ويترك البشرة ناعمة.",
  "دلكي به الجسم المبلل بحركات دائرية ثم اشطفيه. مرة أسبوعياً.", "", "", "");

// Names of the categories in Arabic
var categoryNames = {
  skincare: "العناية بالبشرة",
  makeup: "المكياج",
  hairbody: "الشعر والجسم"
};

// ---------- 2. SHOPPING DATA ----------
var cart = [];        // each item: { id: 1, qty: 2 }
var wishlist = [];    // list of product ids
var payMethod = "card";
var popupMode = "";   // which popup is open: cart / wishlist / details / checkout
var popupProductId = 0;

// ---------- 3. SMALL HELPER FUNCTIONS ----------
function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
  return null;
}

function formatPrice(number) {
  return number + " ر.س";
}

function isInWishlist(id) {
  for (var i = 0; i < wishlist.length; i++) {
    if (wishlist[i] == id) {
      return true;
    }
  }
  return false;
}

function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(function () {
    toast.style.display = "none";
  }, 2000);
}

// ---------- 4. PRODUCT CARD ----------
// Builds the HTML of one product card.
// "label" is optional: it replaces the category text (used in skin analysis results)
function cardHtml(p, label) {
  var tagText = categoryNames[p.category] + " · " + p.type;
  if (label) {
    tagText = label;
  }

  var badge = "";
  var priceHtml = formatPrice(p.price);
  if (p.oldPrice > 0) {
    var discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    badge = '<span class="badge">خصم ' + discount + '%</span>';
    priceHtml = formatPrice(p.price) + '<span class="old-price">' + formatPrice(p.oldPrice) + '</span>';
  }

  var heartClass = "btn-heart";
  var heartSign = "♡";
  if (isInWishlist(p.id)) {
    heartClass = "btn-heart active";
    heartSign = "♥";
  }

  var html = "";
  html += '<div class="card">';
  html += '  <div class="card-img" onclick="openDetails(' + p.id + ')">';
  html += '    <img src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.style.display=\'none\'">';
  html += badge;
  html += '  </div>';
  html += '  <div class="card-body">';
  html += '    <span class="category-tag">' + tagText + '</span>';
  html += '    <h3>' + p.name + '</h3>';
  html += '    <span class="brand-name">' + p.brand + '</span>';
  html += '    <p class="desc">' + p.desc + '</p>';
  html += '    <div class="price">' + priceHtml + '</div>';
  html += '    <button class="btn-details" onclick="openDetails(' + p.id + ')">عرض التفاصيل</button>';
  html += '  </div>';
  // bottom bar of the card: add to cart + wishlist heart
  html += '  <div class="card-bar">';
  html += '    <button class="btn-cart" onclick="addToCart(' + p.id + ')">أضيفي للسلة</button>';
  html += '    <button class="' + heartClass + '" onclick="toggleWishlist(' + p.id + ')" title="المفضلة">' + heartSign + '</button>';
  html += '  </div>';
  html += '</div>';
  return html;
}

// Puts a list of products inside a container
function showCards(containerId, list) {
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += cardHtml(list[i]);
  }
  if (html == "") {
    html = '<p class="empty-text" style="grid-column:1/-1;">لا توجد منتجات مطابقة للبحث.</p>';
  }
  document.getElementById(containerId).innerHTML = html;
}

// ---------- 5. HOME PAGE SECTIONS ----------
function showHomeSections() {
  var featured = [];
  var best = [];
  var offers = [];

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    if (p.tags.indexOf("featured") != -1 && featured.length < 4) {
      featured.push(p);
    }
    if (p.tags.indexOf("best") != -1 && best.length < 4) {
      best.push(p);
    }
    if (p.oldPrice > 0) {
      offers.push(p);
    }
  }

  showCards("featuredGrid", featured);
  showCards("bestGrid", best);
  showCards("offersGrid", offers);
}

// List of brands (no repeats)
var brandList = [];

function makeBrandList() {
  for (var i = 0; i < products.length; i++) {
    if (brandList.indexOf(products[i].brand) == -1) {
      brandList.push(products[i].brand);
    }
  }
}

function showBrands() {
  var html = "";
  for (var i = 0; i < brandList.length; i++) {
    html += '<button class="brand-box" onclick="showBrand(' + i + ')">' + brandList[i] + '</button>';
  }
  document.getElementById("brandsBox").innerHTML = html;
}

// Clicking a brand shows its products in the shop section
function showBrand(index) {
  resetFilters();
  document.getElementById("brandFilter").value = brandList[index];
  applyFilters();
  document.getElementById("shop").scrollIntoView();
}

// ---------- 6. FILTERS AND SEARCH ----------
function fillFilterLists() {
  // Brand list
  var brandHtml = '<option value="all">كل الماركات</option>';
  for (var i = 0; i < brandList.length; i++) {
    brandHtml += '<option value="' + brandList[i] + '">' + brandList[i] + '</option>';
  }
  document.getElementById("brandFilter").innerHTML = brandHtml;

  // Product type list (no repeats)
  var types = [];
  for (var j = 0; j < products.length; j++) {
    if (types.indexOf(products[j].type) == -1) {
      types.push(products[j].type);
    }
  }
  var typeHtml = '<option value="all">كل الأنواع</option>';
  for (var k = 0; k < types.length; k++) {
    typeHtml += '<option value="' + types[k] + '">' + types[k] + '</option>';
  }
  document.getElementById("typeFilter").innerHTML = typeHtml;
}

// Checks if the price is inside the chosen price range
function priceMatches(price, range) {
  if (range == "all") { return true; }
  if (range == "1") { return price < 60; }
  if (range == "2") { return price >= 60 && price <= 100; }
  return price > 100;
}

function applyFilters() {
  var category = document.getElementById("categoryFilter").value;
  var brand = document.getElementById("brandFilter").value;
  var type = document.getElementById("typeFilter").value;
  var priceRange = document.getElementById("priceFilter").value;
  var searchText = document.getElementById("searchInput").value.toLowerCase();

  var result = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var ok = true;

    if (category != "all" && p.category != category) { ok = false; }
    if (brand != "all" && p.brand != brand) { ok = false; }
    if (type != "all" && p.type != type) { ok = false; }
    if (!priceMatches(p.price, priceRange)) { ok = false; }

    if (searchText != "") {
      var allText = (p.name + " " + p.brand + " " + p.type + " " + p.desc).toLowerCase();
      if (allText.indexOf(searchText) == -1) { ok = false; }
    }

    if (ok) { result.push(p); }
  }

  showCards("shopGrid", result);
  document.getElementById("resultsText").textContent = "عدد المنتجات: " + result.length;
}

function resetFilters() {
  document.getElementById("categoryFilter").value = "all";
  document.getElementById("brandFilter").value = "all";
  document.getElementById("typeFilter").value = "all";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("searchInput").value = "";
  applyFilters();
}

// Used by the links "Skincare" and "Makeup" in the menu
function showCategory(category) {
  resetFilters();
  document.getElementById("categoryFilter").value = category;
  applyFilters();
}

// Shows or hides the search bar when the search icon is pressed
function toggleSearch() {
  var row = document.getElementById("searchRow");
  if (row.className == "search-row show") {
    row.className = "search-row";
  } else {
    row.className = "search-row show";
    document.getElementById("searchInput").focus();
  }
}

// Newsletter (demo only: nothing is saved or sent)
function subscribe(inputId) {
  var email = document.getElementById(inputId).value.trim();
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    showToast("فضلاً أدخلي بريداً إلكترونياً صحيحاً");
    return;
  }
  document.getElementById(inputId).value = "";
  showToast("شكراً لاشتراكك! (تجريبي)");
}

// Used by the search bar in the header
function searchFromTop() {
  applyFilters();
  document.getElementById("shop").scrollIntoView();
}

// Draws all product lists again (used after the wishlist changes)
function refreshAll() {
  showHomeSections();
  applyFilters();
}

// ---------- 7. POPUP WINDOW ----------
function openPopup(title) {
  document.getElementById("popupTitle").textContent = title;
  document.getElementById("overlay").classList.add("show");
}

function closeOverlay() {
  document.getElementById("overlay").classList.remove("show");
  popupMode = "";
}

function closeOverlayFromBackground(event) {
  if (event.target.id == "overlay") {
    closeOverlay();
  }
}

// ---------- 8. SHOPPING CART ----------
function cartItemsCount() {
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count += cart[i].qty;
  }
  return count;
}

function updateCounters() {
  document.getElementById("cartCount").textContent = cartItemsCount();
  document.getElementById("wishCount").textContent = wishlist.length;
}

function addToCart(id) {
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }
  if (!found) {
    cart.push({ id: id, qty: 1 });
  }
  updateCounters();
  showToast("تمت إضافة المنتج إلى السلة");
  if (popupMode == "wishlist") { showWishlistContent(); }
}

function changeQty(id, change) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + change;
    }
  }
  // remove items with quantity 0
  var newCart = [];
  for (var j = 0; j < cart.length; j++) {
    if (cart[j].qty > 0) { newCart.push(cart[j]); }
  }
  cart = newCart;
  updateCounters();
  showCartContent();
}

function removeFromCart(id) {
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != id) { newCart.push(cart[i]); }
  }
  cart = newCart;
  updateCounters();
  showCartContent();
  showToast("تم حذف المنتج من السلة");
}

function cartTotal() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += findProduct(cart[i].id).price * cart[i].qty;
  }
  return total;
}

function openCart() {
  popupMode = "cart";
  openPopup("سلة المشتريات");
  showCartContent();
}

function showCartContent() {
  popupMode = "cart";
  document.getElementById("popupTitle").textContent = "سلة المشتريات";

  if (cart.length == 0) {
    document.getElementById("popupContent").innerHTML = '<p class="empty-text">سلتك فارغة حالياً. أضيفي منتجاتك المفضلة 🤍</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < cart.length; i++) {
    var p = findProduct(cart[i].id);
    var qty = cart[i].qty;
    html += '<div class="row">';
    html += '  <img src="' + p.image + '" alt="' + p.name + '" onerror="this.style.visibility=\'hidden\'">';
    html += '  <div>';
    html += '    <h4>' + p.name + '</h4>';
    html += '    <small>' + p.brand + ' · ' + formatPrice(p.price) + '</small>';
    html += '    <div class="qty">';
    html += '      <button onclick="changeQty(' + p.id + ', -1)">−</button>';
    html += '      <span>' + qty + '</span>';
    html += '      <button onclick="changeQty(' + p.id + ', 1)">+</button>';
    html += '      <button class="remove-btn" onclick="removeFromCart(' + p.id + ')">حذف</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <b>' + formatPrice(p.price * qty) + '</b>';
    html += '</div>';
  }
  html += '<div class="total-line"><span>الإجمالي</span><span>' + formatPrice(cartTotal()) + '</span></div>';
  html += '<div class="notice">هذه سلة تجريبية لمشروع جامعي، ولن يتم تحصيل أي مبلغ حقيقي.</div>';
  html += '<button class="main-btn" style="width:100%" onclick="showCheckout()">متابعة إلى الدفع</button>';
  document.getElementById("popupContent").innerHTML = html;
}

// ---------- 9. CHECKOUT (DEMO) ----------
function showCheckout() {
  popupMode = "checkout";
  document.getElementById("popupTitle").textContent = "إتمام الطلب (تجريبي)";

  var html = "";
  html += '<div class="form-field"><label>الاسم</label><input type="text" id="custName" placeholder="اسمك الكامل"></div>';
  html += '<div class="form-field"><label>رقم الجوال</label><input type="tel" id="custPhone" placeholder="05xxxxxxxx"></div>';
  html += '<div class="form-field"><label>المدينة والعنوان</label><input type="text" id="custAddress" placeholder="المدينة، الحي، الشارع"></div>';
  html += '<h4>طريقة الدفع</h4>';
  html += '<div class="pay-options">';
  html += '  <button class="pay-btn" id="pay_card" onclick="choosePay(\'card\')">بطاقة مدى / ائتمانية</button>';
  html += '  <button class="pay-btn" id="pay_cash" onclick="choosePay(\'cash\')">الدفع عند الاستلام</button>';
  html += '  <button class="pay-btn" id="pay_tabby" onclick="choosePay(\'tabby\')">تابي</button>';
  html += '  <button class="pay-btn" id="pay_tamara" onclick="choosePay(\'tamara\')">تمارا</button>';
  html += '</div>';
  html += '<div class="total-line"><span>الإجمالي</span><span>' + formatPrice(cartTotal()) + '</span></div>';
  html += '<div class="notice">محاكاة فقط: لا يوجد اتصال ببوابة دفع حقيقية ولن يتم خصم أي مبلغ.</div>';
  html += '<button class="main-btn" style="width:100%" onclick="placeOrder()">تأكيد الطلب التجريبي</button>';
  html += '<button class="line-btn" style="width:100%; margin:8px 0 0;" onclick="showCartContent()">العودة للسلة</button>';
  document.getElementById("popupContent").innerHTML = html;

  choosePay(payMethod);
}

// Highlights the chosen payment button
function choosePay(method) {
  payMethod = method;
  var methods = ["card", "cash", "tabby", "tamara"];
  for (var i = 0; i < methods.length; i++) {
    var button = document.getElementById("pay_" + methods[i]);
    if (methods[i] == method) {
      button.className = "pay-btn selected";
    } else {
      button.className = "pay-btn";
    }
  }
}

function placeOrder() {
  var name = document.getElementById("custName").value.trim();
  var phone = document.getElementById("custPhone").value.trim();
  var address = document.getElementById("custAddress").value.trim();

  if (name == "" || phone == "" || address == "") {
    showToast("فضلاً أدخلي الاسم ورقم الجوال والعنوان");
    return;
  }

  var orderNumber = Math.floor(100000 + Math.random() * 900000);
  cart = [];
  updateCounters();

  var html = "";
  html += '<div class="success">';
  html += '  <div class="check">✓</div>';
  html += '  <h2>شكراً لكِ ' + name + '، تم إنشاء طلبك التجريبي</h2>';
  html += '  <p>رقم الطلب: <b>#' + orderNumber + '</b></p>';
  html += '  <p>لم يتم خصم أي مبلغ، هذه تجربة تعليمية فقط.</p>';
  html += '  <button class="main-btn" onclick="closeOverlay()">العودة للمتجر</button>';
  html += '</div>';
  document.getElementById("popupContent").innerHTML = html;
}

// ---------- 10. WISHLIST ----------
function toggleWishlist(id) {
  if (isInWishlist(id)) {
    removeFromWishlist(id);
    showToast("تمت إزالة المنتج من المفضلة");
  } else {
    wishlist.push(id);
    showToast("تمت إضافة المنتج إلى المفضلة ♡");
  }
  afterWishlistChange();
}

function removeFromWishlist(id) {
  var newList = [];
  for (var i = 0; i < wishlist.length; i++) {
    if (wishlist[i] != id) { newList.push(wishlist[i]); }
  }
  wishlist = newList;
}

function afterWishlistChange() {
  updateCounters();
  refreshAll();
  if (popupMode == "wishlist") { showWishlistContent(); }
  if (popupMode == "details") { showDetailsContent(popupProductId); }
}

function openWishlist() {
  popupMode = "wishlist";
  openPopup("المفضلة");
  showWishlistContent();
}

function showWishlistContent() {
  popupMode = "wishlist";
  document.getElementById("popupTitle").textContent = "المفضلة";

  if (wishlist.length == 0) {
    document.getElementById("popupContent").innerHTML = '<p class="empty-text">لم تضيفي أي منتج إلى المفضلة بعد ♡</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < wishlist.length; i++) {
    var p = findProduct(wishlist[i]);
    html += '<div class="row">';
    html += '  <img src="' + p.image + '" alt="' + p.name + '" onerror="this.style.visibility=\'hidden\'">';
    html += '  <div>';
    html += '    <h4>' + p.name + '</h4>';
    html += '    <small>' + p.brand + ' · ' + formatPrice(p.price) + '</small>';
    html += '    <div class="qty">';
    html += '      <button class="btn-cart" style="flex:none; padding:6px 14px;" onclick="addToCart(' + p.id + ')">أضيفي للسلة</button>';
    html += '      <button class="remove-btn" onclick="toggleWishlist(' + p.id + ')">إزالة</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <span></span>';
    html += '</div>';
  }
  document.getElementById("popupContent").innerHTML = html;
}

// ---------- 11. PRODUCT DETAILS ----------
function openDetails(id) {
  popupMode = "details";
  popupProductId = id;
  openPopup("تفاصيل المنتج");
  showDetailsContent(id);
}

function showDetailsContent(id) {
  var p = findProduct(id);
  popupMode = "details";
  popupProductId = id;
  document.getElementById("popupTitle").textContent = "تفاصيل المنتج";

  var priceHtml = formatPrice(p.price);
  if (p.oldPrice > 0) {
    priceHtml += '<span class="old-price">' + formatPrice(p.oldPrice) + '</span>';
  }
  var heartText = "♡ أضيفي للمفضلة";
  if (isInWishlist(p.id)) { heartText = "♥ في المفضلة (إزالة)"; }

  var html = "";
  html += '<div class="details-top">';
  html += '  <img src="' + p.image + '" alt="' + p.name + '" onerror="this.style.visibility=\'hidden\'">';
  html += '  <div>';
  html += '    <span class="category-tag">' + categoryNames[p.category] + ' · ' + p.type + '</span>';
  html += '    <h3>' + p.name + '</h3>';
  html += '    <div class="brand-name">' + p.brand + '</div>';
  html += '    <p>' + p.desc + '</p>';
  html += '    <div class="price" style="font-size:22px;">' + priceHtml + '</div>';
  html += '    <div class="how-box"><b>طريقة الاستخدام:</b><br>' + p.how + '</div>';
  html += '    <button class="main-btn" onclick="addToCart(' + p.id + ')">أضيفي للسلة</button>';
  html += '    <button class="line-btn" onclick="toggleWishlist(' + p.id + ')">' + heartText + '</button>';
  html += '  </div>';
  html += '</div>';

  // Similar products: first the same type, then the same category (maximum 3)
  var similar = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].id != p.id && products[i].type == p.type && similar.length < 3) {
      similar.push(products[i]);
    }
  }
  for (var j = 0; j < products.length; j++) {
    if (products[j].id != p.id && products[j].category == p.category && similar.indexOf(products[j]) == -1 && similar.length < 3) {
      similar.push(products[j]);
    }
  }

  html += '<h3 class="similar-title">منتجات مشابهة</h3>';
  html += '<div class="similar-grid">';
  for (var k = 0; k < similar.length; k++) {
    var s = similar[k];
    html += '<div class="card">';
    html += '  <div class="card-img" onclick="showDetailsContent(' + s.id + ')">';
    html += '    <img src="' + s.image + '" alt="' + s.name + '" onerror="this.style.display=\'none\'">';
    html += '  </div>';
    html += '  <div class="card-body">';
    html += '    <h3 style="font-size:14px;">' + s.name + '</h3>';
    html += '    <div class="price">' + formatPrice(s.price) + '</div>';
    html += '    <button class="btn-details" onclick="showDetailsContent(' + s.id + ')">عرض</button>';
    html += '  </div>';
    html += '</div>';
  }
  html += '</div>';

  document.getElementById("popupContent").innerHTML = html;
}

// ---------- 12. SKIN ANALYSIS ----------
// Questions: each answer has a value = the skin type it points to
var questions = [
  {
    text: "كيف تشعرين ببشرتك بعد غسلها بنصف ساعة؟",
    answers: [
      { text: "مشدودة وجافة", value: "dry" },
      { text: "مريحة ومتوازنة", value: "normal" },
      { text: "لامعة في الجبهة والأنف فقط", value: "combo" },
      { text: "لامعة ودهنية في كل الوجه", value: "oily" }
    ]
  },
  {
    text: "هل تظهر اللمعة على وجهك خلال النهار؟",
    answers: [
      { text: "لا تظهر تقريباً", value: "dry" },
      { text: "تظهر قليلاً", value: "normal" },
      { text: "تظهر في الجبهة والأنف والذقن", value: "combo" },
      { text: "تظهر في الوجه كله", value: "oily" }
    ]
  },
  {
    text: "كيف تبدو مسامك؟",
    answers: [
      { text: "غير ظاهرة وبشرتي تبدو باهتة أو خشنة", value: "dry" },
      { text: "صغيرة وغير واضحة", value: "normal" },
      { text: "واسعة في الأنف والجبهة فقط", value: "combo" },
      { text: "واسعة وظاهرة في معظم الوجه", value: "oily" }
    ]
  },
  {
    text: "هل تلاحظين تقشراً أو حكة أو حبوباً في وجهك؟",
    answers: [
      { text: "نعم، أرى تقشراً كثيراً", value: "dry" },
      { text: "نادراً", value: "normal" },
      { text: "أحياناً في مناطق معينة", value: "combo" },
      { text: "لدي حبوب وشوائب كثيرة", value: "oily" }
    ]
  }
];

// Information shown in the result for each skin type
var skinInfo = {
  oily: {
    name: "بشرة دهنية",
    features: ["لمعة واضحة في معظم الوجه", "مسام ظاهرة", "قد تظهر الحبوب بسهولة"],
    needs: ["تنظيف لطيف يقلل الزيوت", "ترطيب خفيف غير دهني", "حماية يومية من الشمس"],
    routine: ["غسول رغوي لطيف", "سيروم خفيف (مثل النياسيناميد)", "مرطب جل مائي", "واقي شمس بملمس جاف"]
  },
  dry: {
    name: "بشرة جافة",
    features: ["إحساس بالشد بعد الغسل", "ملمس خشن أو باهت", "قد يظهر تقشر خفيف"],
    needs: ["ترطيب عميق ومستمر", "تنظيف لا يجرد البشرة من زيوتها", "حماية من الشمس"],
    routine: ["غسول كريمي مرطب", "سيروم مرطب (هيالورونيك)", "كريم مرطب غني", "واقي شمس مرطب"]
  },
  combo: {
    name: "بشرة مختلطة",
    features: ["لمعة في الجبهة والأنف والذقن", "جفاف أو طبيعي في الخدين", "مسام واسعة في منطقة T"],
    needs: ["توازن بين التنظيف والترطيب", "منتجات خفيفة", "حماية يومية من الشمس"],
    routine: ["غسول لطيف", "سيروم لتنظيم اللمعة", "مرطب جل خفيف", "واقي شمس خفيف"]
  },
  normal: {
    name: "بشرة عادية",
    features: ["توازن بين الترطيب والدهون", "مسام صغيرة", "قلة الحبوب والحساسية"],
    needs: ["الحفاظ على التوازن", "ترطيب منتظم", "حماية يومية من الشمس"],
    routine: ["غسول لطيف", "سيروم حسب الحاجة", "مرطب خفيف", "واقي شمس يومي"]
  }
};

var cameraStream = null;

function startAnalysis() {
  document.getElementById("analysisBox").style.display = "block";
  document.getElementById("startBtn").style.display = "none";
  showQuestions();
}

function showQuestions() {
  var html = "";
  for (var i = 0; i < questions.length; i++) {
    html += '<div class="question">';
    html += '  <p>' + (i + 1) + '. ' + questions[i].text + '</p>';
    for (var j = 0; j < questions[i].answers.length; j++) {
      var answer = questions[i].answers[j];
      html += '  <label><input type="radio" name="q' + i + '" value="' + answer.value + '"> ' + answer.text + '</label>';
    }
    html += '</div>';
  }
  document.getElementById("questionsBox").innerHTML = html;
}

// ----- Camera (works only after the user gives permission) -----
function openCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("المتصفح لا يدعم الكاميرا");
    return;
  }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
    .then(function (stream) {
      cameraStream = stream;
      var video = document.getElementById("cameraVideo");
      video.srcObject = stream;
      video.style.display = "block";
      document.getElementById("captureBtn").style.display = "inline-block";
    })
    .catch(function () {
      showToast("لم يتم تشغيل الكاميرا. تأكدي من السماح بالوصول للكاميرا.");
    });
}

function stopCamera() {
  if (cameraStream) {
    var tracks = cameraStream.getTracks();
    for (var i = 0; i < tracks.length; i++) {
      tracks[i].stop();
    }
    cameraStream = null;
  }
  document.getElementById("cameraVideo").style.display = "none";
  document.getElementById("captureBtn").style.display = "none";
}

function capturePhoto() {
  var video = document.getElementById("cameraVideo");
  var canvas = document.getElementById("photoCanvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

  var preview = document.getElementById("photoPreview");
  preview.src = canvas.toDataURL("image/jpeg");
  preview.style.display = "block";
  stopCamera();
  showToast("تم التقاط الصورة (تبقى على جهازك فقط)");
}

// ----- Upload a photo (stays on the device, not sent anywhere) -----
function showUploadedPhoto(event) {
  var file = event.target.files[0];
  if (!file) { return; }
  var preview = document.getElementById("photoPreview");
  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";
}

// ----- Analyze: count the answers and find the skin type -----
function analyzeSkin() {
  var counts = { combo: 0, normal: 0, dry: 0, oily: 0 };

  for (var i = 0; i < questions.length; i++) {
    var options = document.getElementsByName("q" + i);
    var answered = false;
    for (var j = 0; j < options.length; j++) {
      if (options[j].checked) {
        counts[options[j].value] = counts[options[j].value] + 1;
        answered = true;
      }
    }
    if (!answered) {
      showToast("فضلاً أجيبي عن كل الأسئلة");
      return;
    }
  }

  // The skin type with the highest count wins
  var types = ["combo", "normal", "dry", "oily"];
  var skinType = types[0];
  for (var k = 1; k < types.length; k++) {
    if (counts[types[k]] > counts[skinType]) {
      skinType = types[k];
    }
  }

  stopCamera();
  showResult(skinType);
}

function listHtml(items) {
  var html = "<ul>";
  for (var i = 0; i < items.length; i++) {
    html += "<li>" + items[i] + "</li>";
  }
  return html + "</ul>";
}

function showResult(skinType) {
  var info = skinInfo[skinType];

  var html = "";
  html += '<h3 class="result-title">نوع بشرتك المقترح: ' + info.name + '</h3>';
  html += '<div class="notice">هذه اقتراحات تعليمية مبنية على إجاباتك وليست تشخيصاً طبياً. عند وجود مشكلة جلدية استشيري طبيبة الجلدية.</div>';
  html += '<div class="result-info"><h4>خصائص بشرتك</h4>' + listHtml(info.features) + '</div>';
  html += '<div class="result-info"><h4>احتياجات بشرتك</h4>' + listHtml(info.needs) + '</div>';
  html += '<div class="result-info"><h4>روتين مقترح</h4>' + listHtml(info.routine) + '</div>';
  html += '<h3 class="result-title">منتجات مقترحة من متجرنا</h3>';
  html += '<div class="grid" id="recommendGrid"></div>';
  document.getElementById("resultBox").innerHTML = html;
  document.getElementById("resultBox").style.display = "block";

  // One product for each step: cleanser, moisturizer, serum, sunscreen
  var roles = ["cleanser", "moisturizer", "serum", "sunscreen"];
  var roleNames = ["غسول الوجه", "المرطب", "السيروم", "واقي الشمس"];
  var cards = "";
  for (var r = 0; r < roles.length; r++) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].role == roles[r] && products[i].skins.indexOf(skinType) != -1) {
        cards += cardHtml(products[i], roleNames[r]);
        break;   // take only the first matching product
      }
    }
  }
  document.getElementById("recommendGrid").innerHTML = cards;
  document.getElementById("resultBox").scrollIntoView();
}

// ---------- 13. START THE WEBSITE ----------
makeBrandList();
fillFilterLists();
showBrands();
showHomeSections();
applyFilters();
updateCounters();

// =====================================================
// ADDED: Skin type dropdown (بشرة دهنية / جافة / عادية / مختلطة / حساسة)
// The number lists below are product ids. Edit them if you want to change what shows.
// =====================================================
var skinTypeInfo = {
  oily:      { name: "البشرة الدهنية",  ids: [1, 5, 6, 13, 14, 16, 17] },
  dry:       { name: "البشرة الجافة",   ids: [2, 3, 7, 10, 12, 14, 15] },
  normal:    { name: "البشرة العادية",  ids: [2, 4, 7, 8, 9, 10, 12, 14, 17] },
  combo:     { name: "البشرة المختلطة", ids: [1, 5, 6, 13, 14, 16, 17] },
  sensitive: { name: "البشرة الحساسة",  ids: [2, 3, 4, 11, 12, 13, 15, 17] }
};

// Opens / closes the dropdown under the "أنواع البشرة" link
function toggleSkinMenu(event) {
  event.stopPropagation();
  var menu = document.getElementById("skinMenu");
  if (menu.classList.contains("show")) {
    closeSkinMenu();
    return;
  }
  var rect = event.currentTarget.getBoundingClientRect();
  menu.style.top = rect.bottom + "px";
  menu.classList.add("show");
  var left = rect.left + rect.width / 2 - menu.offsetWidth / 2;
  if (left < 8) { left = 8; }
  if (left + menu.offsetWidth > window.innerWidth - 8) { left = window.innerWidth - menu.offsetWidth - 8; }
  menu.style.left = left + "px";
}

function closeSkinMenu() {
  document.getElementById("skinMenu").classList.remove("show");
}

// close the dropdown when the user clicks anywhere else or scrolls
document.addEventListener("click", closeSkinMenu);
document.addEventListener("scroll", closeSkinMenu, true);

function showSkin(type) {
  var info = skinTypeInfo[type];
  closeSkinMenu();
  resetFilters();

  var list = [];
  for (var i = 0; i < products.length; i++) {
    if (info.ids.indexOf(products[i].id) != -1) {
      list.push(products[i]);
    }
  }

  showCards("shopGrid", list);
  document.getElementById("resultsText").textContent = "منتجات تناسب " + info.name + " — العدد: " + list.length;

  // highlight the chosen type inside the dropdown
  var items = document.querySelectorAll(".skin-menu a");
  for (var b = 0; b < items.length; b++) {
    items[b].classList.remove("active");
    if (items[b].getAttribute("data-skin") == type) {
      items[b].classList.add("active");
    }
  }
}