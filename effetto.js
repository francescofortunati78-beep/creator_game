document.onpointermove = e => {
  let s = document.createElement("div");
  s.className = "trail";
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  document.body.append(s);
  setTimeout(() => s.remove(), 1000);
};