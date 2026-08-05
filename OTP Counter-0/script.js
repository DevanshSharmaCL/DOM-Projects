const otpBtn = document.getElementById("otpBtn");
const timer = document.getElementById("timer");

otpBtn.addEventListener("click", sendOTP);

function sendOTP() {

    let timeLeft = 30;

    otpBtn.disabled = true;

    timer.textContent = `Resend OTP in ${timeLeft}s`;

    const interval = setInterval(function () {

        timeLeft--;

        timer.textContent = `Resend OTP in ${timeLeft}s`;

        if (timeLeft === 0) {

            clearInterval(interval);

            otpBtn.disabled = false;

            timer.textContent = "You can resend the OTP.";

        }

    }, 1000);

}