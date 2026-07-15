// =======================
// جلب عناصر الـ input من الـ HTML
// =======================
let userNameInput = document.getElementById("userNameInput"); // حقل اسم المستخدم
let emailInput = document.getElementById("emailInput");       // حقل الإيميل
let passwordInput = document.getElementById("passwordInput"); // حقل الباسورد
let signUpBtn = document.getElementById("signUpBtn");         // زرار التسجيل
let alert = document.getElementById("alert");                 // رسالة التنبيه
// =======================
// مصفوفة لتخزين المستخدمين
// =======================
let userContainer = []; // أراي فاضية هنحط فيها المستخدمين

// لو فيه بيانات مستخدمين متخزنة قبل كده في localStorage
if (localStorage.getItem("Users") != null) {
  userContainer = JSON.parse(localStorage.getItem("Users")); // نحولها من JSON لأراي
}






// =======================
// فانكشن التسجيل
// =======================
function singUp() {
  let data = {
    userName: userNameInput.value, // قيمة اسم المستخدم
    email: emailInput.value,       // قيمة الإيميل
    password: passwordInput.value, // قيمة الباسورد
  };

  // لو فيه input فاضي
  if (checkInputEmpty() == true) {
    getAlert("All input reguied", "red");
  }

  
  // لو الإيميل شكله غلط (Regex)
  else if (checkEmailRegex() == false) {
    getAlert("Enter valid email", "red");
  }

  else {
    // لو الإيميل مستخدم قبل كده
    if (checkEmailUsing() == true) {
      getAlert("email is using", "red");
    } else {
      userContainer.push(data); // نضيف المستخدم الجديد في الأراي
      localStorage.setItem("Users", JSON.stringify(userContainer)); // نخزن في localStorage
      getAlert("success", "green");
      clearForm(); // تفريغ الفورم

    }
  }
}





// =======================
// حدث الضغط على زرار التسجيل
// =======================
signUpBtn.addEventListener("click", function () {
  singUp();    // تنفيذ التسجيل
});

// =======================
// فانكشن إظهار الرسالة
// =======================
function getAlert(text, color) {
  alert.classList.replace("d-none", "d-block"); // إظهار الرسالة
  alert.innerHTML = text;                       // نص الرسالة
  alert.style.color = color;                    // لون الرسالة
}

// =======================
// تفريغ الفورم
// =======================
function clearForm() {
  emailInput.value = "";    // مسح الإيميل
  userNameInput.value = ""; // مسح اسم المستخدم
  passwordInput.value = ""; // مسح الباسورد
}




// =======================
// التحقق من إن فيه input فاضي
// =======================
function checkInputEmpty() {
  if (emailInput.value == "" || userNameInput.value == "" ||passwordInput.value == "") {
 return true; // فيه input فاضي
  } else {
    return false; // كله تمام
  }
}

// =======================
// التحقق من تكرار الإيميل
// =======================
function checkEmailUsing() {
  for (let i = 0; i < userContainer.length; i++) {
    if (userContainer[i].email == emailInput.value) {
      return true; // الإيميل موجود قبل كده
    }
  }
}
// =======================
// التحقق من صحة الإيميل باستخدام Regex
// =======================
function checkEmailRegex() {
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // شكل الإيميل الصح
  return regex.test(emailInput.value);      // true = إيميل صح / false = غلط
}
