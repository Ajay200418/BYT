document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const DOb = document.getElementById("DOB").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const state = document.getElementById("state").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document
    .getElementById("confrimPassword")
    .value.trim();

  if (
    name === "" ||
    email === "" ||
    tel === "" ||
    DOB === "" ||
    password === "" ||
    confirmPassword === ""
  ) {
    alert("Please fill all the fields.");
    return;
  }

  const user = {
    name,
    email,
    tel,
    DOB,
    address,
    city,
    state,
    pincode,
    password,
    confirmPassword
};
  localStorage.setItem("user", JSON.stringify(user));

  alert("Registration Successful!");

  window.location.href = "login.html";
});
