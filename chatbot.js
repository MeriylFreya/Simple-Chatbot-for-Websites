(function () {
  let step = 0;
  let userData = {};

  // Chat Button
  const chatButton = document.createElement("div");
  chatButton.innerHTML = '<i class="fas fa-cloud"></i>';
  chatButton.style.position = "fixed";
  chatButton.style.bottom = "20px";
  chatButton.style.right = "20px";
  chatButton.style.width = "60px";
  chatButton.style.height = "60px";
  chatButton.style.background = "#4CAF50";
  chatButton.style.color = "white";
  chatButton.style.display = "flex";
  chatButton.style.alignItems = "center";
  chatButton.style.justifyContent = "center";
  chatButton.style.borderRadius = "50%";
  chatButton.style.cursor = "pointer";
  chatButton.style.zIndex = "9999";
  chatButton.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  chatButton.style.transition = "transform 0.3s ease";

  chatButton.onmouseover = () => (chatButton.style.transform = "scale(1.1)");
  chatButton.onmouseout = () => (chatButton.style.transform = "scale(1)");

  // Chat Box
  const chatBox = document.createElement("div");
  chatBox.style.position = "fixed";
  chatBox.style.bottom = "90px";
  chatBox.style.right = "20px";
  chatBox.style.width = "320px";
  chatBox.style.height = "420px";
  chatBox.style.background = "white";
  chatBox.style.display = "none";
  chatBox.style.flexDirection = "column";
  chatBox.style.border = "1px solid #ccc";
  chatBox.style.borderRadius = "12px";
  chatBox.style.overflow = "hidden";
  chatBox.style.boxShadow = "0 6px 20px rgba(0,0,0,0.25)";
  chatBox.style.transition = "opacity 0.4s ease, transform 0.4s ease";
  chatBox.style.opacity = "0";
  chatBox.style.transform = "translateY(20px)";

  chatBox.innerHTML = `
    <div style="background:#4CAF50;color:white;padding:12px;font-weight:bold;">
      Chat Assistant
    </div>
    <div id="messages" style="flex:1;padding:10px;overflow-y:auto;font-family:sans-serif;font-size:14px;"></div>
  `;

  document.body.appendChild(chatButton);
  document.body.appendChild(chatBox);

  chatButton.onclick = () => {
    if (chatBox.style.display === "none") {
      chatBox.style.display = "flex";
      setTimeout(() => {
        chatBox.style.opacity = "1";
        chatBox.style.transform = "translateY(0)";
      }, 50);
      startChat();
    } else {
      chatBox.style.opacity = "0";
      chatBox.style.transform = "translateY(20px)";
      setTimeout(() => (chatBox.style.display = "none"), 400);
    }
  };

  function startChat() {
    step = 0;
    userData = {};
    const messages = document.getElementById("messages");
    messages.innerHTML = "";
    showOptions("Hi! How can I help you today?", ["Services", "Pricing", "Contact"]);
  }

  function showOptions(text, options) {
    const messages = document.getElementById("messages");
    const botMsg = document.createElement("div");
    botMsg.innerHTML = `<b>Bot:</b> ${text}`;
    botMsg.style.margin = "8px 0";
    messages.appendChild(botMsg);

    options.forEach(opt => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.style.margin = "5px";
      btn.style.padding = "8px 12px";
      btn.style.border = "none";
      btn.style.borderRadius = "6px";
      btn.style.background = "#4CAF50";
      btn.style.color = "white";
      btn.style.cursor = "pointer";
      btn.style.transition = "background 0.3s ease";
      btn.onmouseover = () => (btn.style.background = "#45a049");
      btn.onmouseout = () => (btn.style.background = "#4CAF50");
      btn.onclick = () => handleClick(opt);
      messages.appendChild(btn);
    });

    messages.scrollTop = messages.scrollHeight;
  }

  function askInput(text, field) {
    const messages = document.getElementById("messages");
    const botMsg = document.createElement("div");
    botMsg.innerHTML = `<b>Bot:</b> ${text}`;
    botMsg.style.margin = "8px 0";
    messages.appendChild(botMsg);

    const input = document.createElement("input");
    input.placeholder = "Type here...";
    input.style.margin = "5px";
    input.style.padding = "8px";
    input.style.width = "80%";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "6px";

    const btn = document.createElement("button");
    btn.innerText = "Submit";
    btn.style.margin = "5px";
    btn.style.padding = "8px 12px";
    btn.style.border = "none";
    btn.style.borderRadius = "6px";
    btn.style.background = "#4CAF50";
    btn.style.color = "white";
    btn.style.cursor = "pointer";

    btn.onclick = () => {
      userData[field] = input.value;
      messages.innerHTML += `<div><b>You:</b> ${input.value}</div>`;
      nextStep();
    };

    messages.appendChild(input);
    messages.appendChild(btn);
  }

  function handleClick(choice) {
    const messages = document.getElementById("messages");
    messages.innerHTML += `<div><b>You:</b> ${choice}</div>`;
    nextStep(choice);
  }

  function nextStep(choice) {
    step++;

    if (step === 1) {
      showOptions("Great! Please choose:", ["Book Service", "Ask Question"]);
    } else if (step === 2) {
      askInput("Please enter your name:", "name");
    } else if (step === 3) {
      askInput("Please enter your phone number:", "phone");
    } else if (step === 4) {
      const messages = document.getElementById("messages");
      messages.innerHTML += `<div style="margin:8px 0;color:#4CAF50;"><b>Bot:</b> Thank you! We will contact you soon 😊</div>`;
    }
  }
})();