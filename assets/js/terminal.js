document.addEventListener("DOMContentLoaded", () => {
  const t = document.getElementById("terminal-output");
  if (!t) return;

  const lines = [
    "Initializing secure environment...",
    "Identity confirmed: Sherzod (Fortuna / Hac Trader X)",
    "Markets: Crypto | Forex | Stocks",
    "Experience: 4+ years",
    "Skills: IT • Cyber Security • Development",
    "Status: SYSTEM ONLINE"
  ];

  let l = 0, c = 0;

  function type() {
    if (l === lines.length) {
      t.innerHTML += '<span class="cursor">_</span>';
      return;
    }
    if (c < lines[l].length) {
      t.innerHTML += lines[l][c++];
      setTimeout(type, 35);
    } else {
      t.innerHTML += "<br>";
      l++; c = 0;
      setTimeout(type, 400);
    }
  }

  type();
});