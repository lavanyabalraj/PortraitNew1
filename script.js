document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const size = document.getElementById("size").value;
  const style = document.getElementById("style").value;
  const image=document.getElementById("photo").file
  const frame = document.getElementById("frame").checked ? "Yes" : "No";
  const urgent = document.getElementById("urgent").checked ? "Yes" : "No";

  // Replace with your WhatsApp number
  const whatsappNumber = "9384345746"; 

  const message = `Hello, I want to order a portrait.\n
  👤 Name: ${name}
  📧 Email: ${email}
  📱 Phone: ${phone}
  📏 Size: ${size}
     image:${image}
  🎨 Style: ${style}
  🖼 Frame: ${frame}
  ⏳ Urgent: ${urgent}`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});
