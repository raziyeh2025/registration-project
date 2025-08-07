const nameInp = document.getElementById("name");
const emailInp = document.getElementById("email");
const passInp1 = document.getElementById("password1");
const passInp2 = document.getElementById("password2");
const msg = document.getElementById("message");
const form = document.getElementById("reg-form");

form.addEventListener("submit", function (e) {
  msg.style.color = "rgba(245, 238, 238, 0.867)";
  e.preventDefault();

  const name = nameInp.value.trim();
  const email = emailInp.value.trim();
  const pass1 = passInp1.value.trim();
  const pass2 = passInp2.value.trim();
  if (name === "" || email == "" || pass1 == "" || pass2 == "") {
    msg.textContent = "Please fill in all fields";
    msg.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    msg.textContent = "Invalid email address";
    msg.style.color = "red";
    return;
  }
  if (pass1.length < 8) {
    msg.textContent = "Password must be at least 8 characters";
    msg.style.color = "red";
    return;
  }
  if (pass1 != pass2) {
    msg.textContent = "Passwords do not match";
    msg.style.color = "red";
    return;
  }
  msg.textContent = "Registration successful!";
  msg.style.color = "green";
  form.reset();
});
