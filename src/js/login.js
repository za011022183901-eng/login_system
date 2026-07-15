let emailLoginInput = document.getElementById("emailLoginInput");

let passwordLoginInput = document.getElementById("passwordLoginInput");

let loginBtn = document.getElementById("loginBtn");

let alert = document.getElementById("alert"); // رسالة التنبيه

let userContainer2 = [];

if (localStorage.getItem("Users") != null) {
  userContainer2 = JSON.parse(localStorage.getItem("Users"));
}
///////////////////////////////////////////////////////////////////////////////
function login() {
  if (emptyCeck() == true) {
    getAlert("All input reguied", "red");
  } else if (checkEmailPassword() == true) {
    window.location.href = "home.html";
  } else {
    getAlert("emain or paswwoed not ok", "red");
  }
}
/////////////////////////////////////////////////////////////////////////////////
function checkEmailPassword() {
  for (let index = 0; index < userContainer2.length; index++) {
    if (
      userContainer2[index].email == emailLoginInput.value &&
      userContainer2[index].password == passwordLoginInput.value
    ) {
      localStorage.setItem("userName", userContainer2[index].userName);

      return true;
    }
  }
}



function getAlert(text, color) {
  alert.classList.replace("d-none", "d-block"); // إظهار الرسالة
  alert.innerHTML = text; // نص الرسالة
  alert.style.color = color; // لون الرسالة
}



loginBtn.addEventListener("click", function () {
  login();
});



function emptyCeck() {
  if (emailLoginInput.value == "" || passwordLoginInput.value == "") {
    return true;
  }
}
