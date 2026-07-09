// document.getElementById("txnForm").addEventListener("submit", async function(e) {
//     e.preventDefault();

//     const payload = {
//         user_id: document.getElementById("user_id").value,
//         merchant_id: document.getElementById("merchant_id").value,
//         amount: parseInt(document.getElementById("amount").value),
//         city: document.getElementById("city").value,
//         payment_mode: document.getElementById("payment_mode").value
//     };

//     const response = await fetch("/transaction", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify(payload)
//     });

//     const result = await response.json();

//     if (response.ok) {
//         alert(result.message);
//     } else {
//         alert("Error: " + result.error);
//     }
// });