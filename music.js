document.addEventListener("click", function () {
  const audio = document.getElementById("bgm");
  audio.muted = false;
  audio.volume = 0;

  audio.play().then(() => {
    let v = 0;
    const fade = setInterval(() => {
      if (v < 1) {
        v += 0.02;
        audio.volume = v;
      } else {
        clearInterval(fade);
      }
    }, 200);
  });
}, { once: true });
