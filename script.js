const N8N_WEBHOOK_URL = "https://akahaya123.app.n8n.cloud/webhook/Questing bot";

function showAsk() {
  document.getElementById("introState").classList.remove("active");
  document.getElementById("askState").classList.add("active");
}

function showIntro() {
  document.getElementById("askState").classList.remove("active");
  document.getElementById("introState").classList.add("active");
}

async function askQuestion() {
  const q = document.getElementById("questionInput").value;
  const box = document.getElementById("answerBox");

  if (!q.trim()) {
    box.innerHTML = "<span class='placeholder'>Please enter a question.</span>";
    return;
  }

  box.innerHTML = "<span class='placeholder'>Thinking…</span>";

  try {
    const res = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q })
    });

    const data = await res.json();
    typeText(box, data.response);
  } catch {
    box.innerHTML = "<span class='placeholder'>Failed to connect.</span>";
  }
}

function typeText(el, text) {
  el.innerHTML = "";
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(t);
  }, 22);
}
