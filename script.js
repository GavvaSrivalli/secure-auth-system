let myFormEl = document.getElementById("myForm");

let emailEl = document.getElementById("email");
let emailErrMsgEl = document.getElementById("emailErrMsg");

let passwordEl = document.getElementById("password");
let passwordErrMsgEl = document.getElementById("passwordErrMsg");


emailEl.addEventListener("blur", function() {
    if (emailEl.value === "") {
        emailErrMsgEl.textContent = "Required*";
        emailErrMsgEl.classList.add("error-msg");
    } else {
        emailErrMsgEl.textContent = "";
        emailErrMsgEl.classList.remove("error-msg");
    }
});

passwordEl.addEventListener("blur", function() {
    if (passwordEl.value === "") {
        passwordErrMsgEl.textContent = "Required*";
        passwordErrMsgEl.classList.add("error-msg");
    } else {
        passwordErrMsgEl.textContent = "";
        passwordErrMsgEl.classList.remove("error-msg");
    }
});

myFormEl.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    if (emailEl.value === "") {
        emailErrMsgEl.textContent = "Required*";
        emailErrMsgEl.classList.add("error-msg");
        isValid = false;
    }

    if (passwordEl.value === "") {
        passwordErrMsgEl.textContent = "Required*";
        passwordErrMsgEl.classList.add("error-msg");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
            username: emailEl.value,
            password: passwordEl.value
        })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                emailErrMsgEl.textContent = data.error;
                emailErrMsgEl.classList.add("error-msg");
            } else {
                localStorage.setItem("token", data.token);
                alert("Login successful 🚀");
                window.location.href = "dashboard.html";
            }
        })
        .catch(err => console.log(err));
});