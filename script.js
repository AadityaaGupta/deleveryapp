document.addEventListener("DOMContentLoaded", function () {
  const shipNowBtn = document.querySelector(".submit-btn");

  shipNowBtn.addEventListener("click", function () {
    const pickup = document.querySelectorAll(".input-field")[0].value.trim();
    const delivery = document.querySelectorAll(".input-field")[1].value.trim();

    if (pickup && delivery) {
      // Redirect to new page for mobile number
      window.location.href = "mob-no.html";
    } else {
      alert("Please enter both Pickup and Delivery pincodes.");
    }
  });
});
