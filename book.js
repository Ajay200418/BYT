function updateAmount() {
    const destinationPrice = Number(document.getElementById("destination").value);
    const travelers = Number(document.getElementById("people").value);
    const amount = document.getElementById("amount");
    if (destinationPrice > 0 && travelers > 0) {
        const total = destinationPrice * travelers;
        amount.value = "₹ " + total;
    } else {
        amount.value = "";
    }
}
document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();
    const destination =
        document.getElementById("destination").options[
        document.getElementById("destination").selectedIndex].text;
        const amount = document.getElementById("amount").value;
        const travelers = document.getElementById("people").value;
    
    alert(
        "Booking Successful!\n\n" +
        "Destination : " + destination +
        "\nTravelers : " + travelers +
        "\nTotal Amount : " + amount
    );
    window.location.href = "index.html";
});