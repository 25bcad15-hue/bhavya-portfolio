document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("sendBtn");

    btn.addEventListener("click", function () {

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (!name || !email || !message) {
            alert("Please fill all fields");
            return;
        }

        fetch("http://localhost:3001/send-message", {   // 👈 FULL URL
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        })
        .then(res => {
            console.log("Response status:", res.status);
            return res.json();
        })
        .then(data => {
            console.log("Data:", data);
            alert("Message sent 💖");
            alert("clicked");
        })
        .catch(err => {
            console.log("Fetch error:", err);
            alert("Error sending message ❌");
        });

    });

});