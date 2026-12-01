
const messages = [
  {
    title: "Un pequeño comienzo",
    text: "Quería empezar diciembre con un pequeño detalle para ti. A veces hay personas que llegan a nuestra vida y, sin hacer demasiado, hacen que ciertos días sean más bonitos. Tú eres una de esas personas. Espero que hoy tengas un día increíble."
  },
  {
    title: "Pensando en ti",
    text: "Espero que hoy te vaya muy bien con tus clases y todo lo que tengas pendiente. Y si el día se pone un poquito pesado, recuerda que también está bien hacer una pausa, respirar y darte un momento para ti. ¡Mucho ánimo!"
  },
  {
    title: "Lo que me gusta de ti",
    text: "Hay algo en tu forma de ser que siempre me ha gustado. Tienes una manera muy tuya de hacer las cosas, de expresarte y de sacarle una sonrisa a los demás. Espero que nunca pierdas esa esencia tan bonita que tienes.",
    game: "bubbles"
  },
  {
    title: "Un deseo para hoy",
    text: "Ojalá hoy te pasen cosas bonitas, de esas que llegan de repente y te cambian el humor para bien. Que no te falten motivos para sonreír, porque la verdad es que tienes una sonrisa muy bonita."
  },
  {
    title: "Una pregunta",
    text: "A ver, pregunta del día: si pudieras pedir un deseo para este cierre de año, algo que de verdad te hiciera mucha ilusión, ¿qué pedirías? No vale decir que pasar todos los exámenes jajaja. ✨",
    game: "wish"
  },
  {
    title: "Un detalle para ti",
    text: "No necesitas una fecha especial para tener un detalle con alguien. A veces simplemente te acuerdas de una persona, quieres hacerla sonreír y buscas una manera de hacerlo.",
    game: "envelope"
  },
  {
    title: "Tu esencia",
    text: "Algo que me gusta de ti es que tienes tu propia manera de ser. Hay personas con las que puedes hablar de cualquier cosa y sentirte a gusto, y siempre he sentido que contigo es así. No cambies esa parte tan bonita de ti."
  },
  {
    title: "Tu valentía",
    text: "Sé que irte lejos para estudiar significó empezar muchas cosas desde cero. Espero que estés disfrutando esta etapa, aprendiendo mucho y descubriendo todo lo que eres capaz de lograr. Aunque a veces cueste, vas muy bien.",
    game: "candle"
  },
  {
    title: "Date un respiro",
    text: "Entre clases, tareas y tantas cosas que seguramente tienes por hacer, no te olvides de disfrutar también. No todo tiene que ser estudiar y cumplir pendientes. Date un gustito, descansa y haz algo que te haga feliz."
  },
  {
    title: "Quiero conocerte un poquito más",
    text: "Tengo curiosidad por saber algo de ti jajaja. ¿Qué es algo que muy pocas personas saben sobre ti, pero que te gustaría que los demás conocieran? 👀",
    game: "choice"
},
  {
    title: "Esos recuerdos",
    text: "A veces me acuerdo de cuando estábamos en la prepa, de las pláticas y de todas esas cosas que pasaban en el salón. Qué curioso cómo uno termina guardando recuerdos de personas que hicieron especial esa etapa. Me da gusto haber coincidido contigo.",
    game: "scratch"
  },
  {
    title: "Vale la pena decirlo",
    text: "Por si nadie te lo ha dicho últimamente: lo estás haciendo muy bien. Sé que estudiar y estar lejos de casa no siempre debe ser sencillo, pero espero que reconozcas todo lo que has logrado. Tienes muchas razones para sentirte orgullosa de ti."
  },
  {
    title: "Buena vibra para ti",
    text: "Te deseo días de esos en los que todo sale bien, en los que te ríes por cualquier tontería y terminas el día pensando que valió la pena. Ojalá diciembre te regale muchos momentos así.",
    game: "hearts"
  },
  {
    title: "Tu manera de ser",
    text: "No sé si te lo dicen seguido, pero tienes una combinación muy bonita de cualidades. Me gusta tu forma de ser, tu manera de expresarte y esos pequeños detalles que te hacen ser tú. Definitivamente eres alguien a quien vale la pena conocer."
  },
  {
    title: "Una pequeña pausa",
    text: "Imagínate que por un momento pudieras detener el tiempo y disfrutar de cualquier lugar, sin prisas ni preocupaciones. ¿Dónde te gustaría estar y con quién compartirías ese momento? ✨",
    game: "snowglobe"
},
  {
    title: "Una canción",
    text: "La misión de hoy es escuchar una canción que te encante. De esas que puedes poner una y otra vez sin aburrirte. Y si te hace sonreír o te recuerda algún momento bonito, mucho mejor."
  },
  {
    title: "Algo muy sincero",
    text: "Quería que este calendario fuera algo más que 24 números y algunas frases. Me pareció bonito dedicarte un ratito de mi tiempo y preparar algo que pudieras abrir cada día. Espero que te esté gustando y que te saque alguna que otra sonrisa.",
    game: "bubbles"
  },
  {
    title: "Lo que deja huella",
    text: "A veces no son los grandes momentos los que más recordamos, sino las pláticas sin sentido, las bromas y las risas que salen de la nada. Son esas pequeñas cosas las que hacen que conocer a alguien valga la pena."
  },
  {
    title: "Un deseo secreto",
    text: "Espero que el próximo año venga lleno de oportunidades para ti. Que puedas cumplir esas metas que tienes en mente, conocer lugares nuevos y vivir experiencias que algún día recuerdes con una sonrisa. Te mereces muchas cosas bonitas.",
    game: "code"
  },
  {
    title: "Elige una estrella",
    text: "Piensa en algo que te gustaría cumplir el próximo año. Puede ser un sueño grande o algo tan sencillo como vivir una experiencia bonita. Ahora elige una estrella y pídele que te acompañe en ese camino. ⭐",
    game: "star"
  },
  {
    title: "Ya casi es Navidad",
    text: "¡Ya casi llega Navidad! Espero que puedas disfrutar estos días, estar con las personas que quieres, comer algo rico y olvidarte un poquito de las preocupaciones. Te mando un abrazo.",
    game: "candle"
  },
  {
    title: "A pesar de la distancia",
    text: "Aunque ahora estemos un poquito más lejos y ya no platiquemos tanto como antes, me sigue dando gusto saber de ti y espero que estés muy bien. Hay personas a las que uno les guarda un cariño especial, y tú eres una de ellas."
  },
  {
    title: "Antes de Nochebuena",
    text: "Bueno, llegamos al penúltimo día. Espero que hayas disfrutado estas pequeñas sorpresas tanto como yo disfruté preparándolas. Mañana te espera la última, y créeme que quería guardar algo bonito para el final.",
    game: "scratch"
  },
  {
    title: "Feliz Navidad, Anahí",
    text: "¡Llegaste al último día! ❤️\n\nQuería cerrar este calendario diciéndote que me dio mucho gusto preparar este pequeño detalle para ti. Tal vez no sea el regalo más grande del mundo, pero sí está hecho con mucho cariño y con la intención de sacarte una sonrisa.\n\nMe da gusto haber coincidido contigo desde aquellos días de la prepa y haber compartido tantas pláticas y momentos. Aunque ahora cada quien esté siguiendo su camino y la distancia haya cambiado un poquito las cosas, espero que sepas que te deseo lo mejor.\n\nOjalá sigas siendo esa niña alegre, auténtica y especial que he tenido la oportunidad de conocer. Que nunca te falten motivos para sonreír, sueños por cumplir y personas que te quieran bonito.\n\nEspero que pases una Navidad increíble, que disfrutes mucho con tu familia y que el próximo año te traiga cosas maravillosas.\n\nY quién sabe, quizá todavía nos queden algunos momentos bonitos por compartir.\n\n¡Feliz Navidad, Anahí! Cuídate mucho. ✨❤️",
    game: "gift"
  }
];



const layout = [
  { day: 7,  theme: "cream", size: "normal" },
  { day: 15, theme: "navy",  size: "normal" },
  { day: 1,  theme: "pine",  size: "wide"   },
  { day: 22, theme: "cream", size: "normal" },
  { day: 10, theme: "berry", size: "normal" },
  { day: 24, theme: "gold",  size: "special"},
  { day: 4,  theme: "cream", size: "normal" },
  { day: 12, theme: "cream", size: "tall"   },
  { day: 9,  theme: "pine",  size: "wide"   },
  { day: 20, theme: "navy",  size: "normal" },
  { day: 13, theme: "berry", size: "normal" },
  { day: 18, theme: "cream", size: "normal" },
  { day: 3,  theme: "berry", size: "wide"   },
  { day: 19, theme: "navy",  size: "normal" },
  { day: 6,  theme: "cream", size: "wide"   },
  { day: 14, theme: "pine",  size: "normal" },
  { day: 2,  theme: "navy",  size: "normal" },
  { day: 11, theme: "cream", size: "normal" },
  { day: 17, theme: "pine",  size: "wide"   },
  { day: 5,  theme: "berry", size: "normal" },
  { day: 21, theme: "navy",  size: "wide"   },
  { day: 8,  theme: "cream", size: "normal" },
  { day: 16, theme: "berry", size: "normal" },
  { day: 23, theme: "pine",  size: "wide"   }
];

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");
const today = new Date();
const currentDay = today.getFullYear() === 2026 && today.getMonth() === 11 ? today.getDate() : 0;
const opened = new Set(JSON.parse(localStorage.getItem("anahi-opened-days") || "[]"));

layout.forEach(({ day, theme, size }) => {
  const button = document.createElement("button");
  const locked = day > currentDay;
  const is24 = day === 24;

  button.className = `day theme-${theme}${locked ? " locked" : ""}${opened.has(day) ? " opened" : ""}${is24 ? " special" : ""}`;
  button.dataset.day = day;
  button.dataset.size = size;
  button.setAttribute("aria-label", locked ? `Día ${day}, se abre el ${day} de diciembre` : `Abrir día ${day}`);

  if (is24) {
    button.innerHTML = `
      <span class="badge-24">EL GRAN DÍA</span>
      <span class="ribbon-v"></span>
      <span class="ribbon-h"></span>
      <span class="bow-center"></span>
      <span class="number">24</span>
    `;
  } else {
    button.innerHTML = `
      <span class="hint">${locked ? "" : opened.has(day) ? "ABIERTO" : "ABRIR"}</span>
      <span class="number">${day}</span>
    `;
  }

  button.addEventListener("click", () => openDay(day, button));
  calendar.appendChild(button);
});

let toastTimer;
function showLockedMessage(day) {
  const toast = document.getElementById("locked-toast");
  if (!toast) return;
  toast.textContent = `Esta sorpresa se abre el ${day} de diciembre`;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function openDay(day, tileElement) {
  if (day > currentDay) {
    tileElement.classList.remove("shake");
    void tileElement.offsetWidth;
    tileElement.classList.add("shake");
    showLockedMessage(day);
    return;
  }

  const item = messages[day - 1];
  const msgEl = document.getElementById("modal-message");
  const extra = document.getElementById("extra-content");
  const modalBox = modal.querySelector(".modal");

  document.getElementById("modal-kicker").textContent = day === 24 ? "UNA SORPRESA ESPECIAL" : "UNA PEQUEÑA SORPRESA";
  document.getElementById("modal-day").textContent = `DÍA ${day}`;
  document.getElementById("modal-title").textContent = item.title;
  msgEl.textContent = item.text;

  // Quitamos "gift" de aquí para que la carta del 24 se lea nítida
  const unlockGames = ["bubbles", "candle", "scratch", "snowglobe", "envelope", "hearts", "code"];
  msgEl.classList.remove("secret-blur", "revealed");
  if (item.game && unlockGames.includes(item.game)) {
    msgEl.classList.add("secret-blur");
  }

  extra.innerHTML = "";
  if (item.game) addGame(item.game, extra, msgEl);

  // En el día 24 hacemos la carta más compacta y ponemos el botón arriba del texto
  modalBox.classList.toggle("day-24", day === 24);
  const inner = modal.querySelector(".modal-inner");
  if (inner) {
    if (day === 24) {
      inner.insertBefore(extra, msgEl);
    } else {
      inner.insertBefore(msgEl, extra);
    }
  }

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");

  opened.add(day);
  localStorage.setItem("anahi-opened-days", JSON.stringify([...opened]));
  tileElement.classList.add("opened");
  const hint = tileElement.querySelector(".hint");
  if (hint) hint.textContent = "ABIERTO";
}


function addGame(type, target, msgEl) {
  const box = document.createElement("div");
  box.className = "game";
  const result = document.createElement("div");
  result.className = "answer";

  const revealMessage = (note) => {
    if (msgEl) msgEl.classList.add("revealed");
    result.textContent = note;
  };

  if (type === "bubbles") {
    box.innerHTML = "<p>Explota todas las burbujas para leer tu mensaje ✨</p>";
    const area = document.createElement("div");
    area.className = "bubble-area";
    let left = 6;
    ["🫧", "✨", "⭐", "🫧", "❄️", "✨"].forEach(icon => {
      const b = document.createElement("button");
      b.className = "bubble-btn";
      b.textContent = icon;
      b.onclick = () => {
        if (b.classList.contains("popped")) return;
        b.classList.add("popped");
        left--;
        if (left === 0) revealMessage("¡Sorpresa desbloqueada! ✨");
      };
      area.appendChild(b);
    });
    box.appendChild(area);

  } else if (type === "envelope") {
    box.innerHTML = "<p>Toca el sobre sellado para abrir tu nota 💌</p>";
    const envBtn = document.createElement("button");
    envBtn.className = "envelope-btn";
    envBtn.textContent = "✉️";
    envBtn.onclick = () => {
      envBtn.textContent = "📩";
      revealMessage("¡Nota abierta! ✨");
    };
    box.appendChild(envBtn);

  } else if (type === "hearts") {
    box.innerHTML = "<p>Atrapa las 5 estrellas saltando para ver tu mensaje ⭐</p>";
    const area = document.createElement("div");
    area.className = "hearts-area";
    let caught = 0;
    for (let i = 0; i < 5; i++) {
      const h = document.createElement("button");
      h.className = "heart-target";
      h.textContent = "⭐";
      h.onclick = () => {
        if (h.classList.contains("caught")) return;
        h.classList.add("caught");
        h.textContent = "✨";
        caught++;
        if (caught === 5) revealMessage("¡Las atrapaste todas! ✨");
      };
      area.appendChild(h);
    }
    box.appendChild(area);

  } else if (type === "code") {
    box.innerHTML = "<p>Toca la clave navideña en orden: <b>🎄 → ⭐ → ☕</b></p>";
    const screen = document.createElement("div");
    screen.className = "code-display";
    box.appendChild(screen);

    const secret = ["🎄", "⭐", "☕"];
    let entered = [];

    ["⭐", "☕", "🎄"].forEach(sym => {
      const b = document.createElement("button");
      b.textContent = sym;
      b.onclick = () => {
        entered.push(sym);
        screen.textContent = entered.join(" ");
        if (entered.length === 3) {
          if (entered.join("") === secret.join("")) {
            revealMessage("¡Clave correcta! Mensaje desbloqueado 🔓");
          } else {
            result.textContent = "Ups, intenta de nuevo (🎄 → ⭐ → ☕)";
            setTimeout(() => { entered = []; screen.textContent = ""; }, 700);
          }
        }
      };
      box.appendChild(b);
    });

  } else if (type === "candle") {
    box.innerHTML = "<p>Mantén presionado el botón para encender la vela 🕯️</p><div class='candle-box'><div class='candle-visual'><div class='candle-wick'></div><div class='candle-flame' id='flame'></div></div></div>";
    const flame = box.querySelector("#flame");
    const holdBtn = document.createElement("button");
    holdBtn.className = "hold-btn";
    holdBtn.textContent = "🔥 Mantener presionado";

    let progress = 0;
    let timer = null;
    let done = false;

    const startHold = (e) => {
      e.preventDefault();
      if (done) return;
      timer = setInterval(() => {
        progress += 4;
        const scale = Math.min(1.15, 0.2 + (progress / 100));
        flame.style.opacity = Math.min(1, progress / 40);
        flame.style.transform = `translateX(-50%) scale(${scale})`;
        if (progress >= 100) {
          done = true;
          clearInterval(timer);
          holdBtn.textContent = "✨ Vela encendida";
          revealMessage("La luz reveló tu mensaje de hoy ✨");
        }
      }, 45);
    };

    const stopHold = () => {
      clearInterval(timer);
      if (!done) {
        progress = 0;
        flame.style.opacity = 0;
        flame.style.transform = "translateX(-50%) scale(0.1)";
      }
    };

    holdBtn.addEventListener("pointerdown", startHold);
    holdBtn.addEventListener("pointerup", stopHold);
    holdBtn.addEventListener("pointerleave", stopHold);
    box.querySelector(".candle-box").appendChild(holdBtn);

  } else if (type === "scratch") {
    box.innerHTML = "<p>Rasca la tarjeta dorada con tu dedo 🪙</p>";
    const wrap = document.createElement("div");
    wrap.className = "scratch-wrap";
    wrap.innerHTML = "<span class='scratch-secret-text'>✨ ¡Sigue rascando! ✨</span>";
    const canvas = document.createElement("canvas");
    canvas.className = "scratch-canvas";
    wrap.appendChild(canvas);
    box.appendChild(wrap);

    setTimeout(() => {
      const rect = wrap.getBoundingClientRect();
      canvas.width = rect.width || 280;
      canvas.height = rect.height || 86;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#c89f53";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px 'DM Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✨ RASCA AQUÍ ✨", canvas.width / 2, canvas.height / 2 + 5);

      let scratching = false;
      let strokes = 0;

      const scratch = (e) => {
        if (!scratching) return;
        const bounds = canvas.getBoundingClientRect();
        const x = (e.clientX || (e.touches && e.touches.clientX)) - bounds.left;
        const y = (e.clientY || (e.touches && e.touches.clientY)) - bounds.top;
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 18, 0, Math.PI * 2);
        ctx.fill();
        strokes++;
        if (strokes > 28) {
          canvas.style.transition = "opacity 0.4s";
          canvas.style.opacity = "0";
          wrap.querySelector(".scratch-secret-text").textContent = "✨ ¡Descubierto! ✨";
          revealMessage("¡Mensaje revelado!");
        }
      };

      canvas.addEventListener("pointerdown", (e) => { scratching = true; scratch(e); });
      canvas.addEventListener("pointermove", scratch);
      window.addEventListener("pointerup", () => { scratching = false; });
    }, 50);

  } else if (type === "snowglobe") {
    box.innerHTML = "<p>Toca 5 veces la bola de nieve para agitarla ❄️</p>";
    const globe = document.createElement("button");
    globe.className = "snowglobe-btn";
    globe.textContent = "🔮";
    let taps = 0;
    globe.onclick = () => {
      taps++;
      globe.style.transform = `rotate(${taps % 2 === 0 ? 15 : -15}deg) scale(1.08)`;
      if (taps >= 5) {
        globe.textContent = "🎄";
        globe.style.transform = "none";
        revealMessage("¡La nieve reveló tu mensaje! ❄️");
      }
    };
    box.appendChild(globe);

  } else if (type === "gift") {
    box.innerHTML = "<p>Llegaste al último día… desata el listón para abrir tu regalo final ✨</p>";
    const giftBtn = document.createElement("button");
    giftBtn.className = "gift-unwrap-btn";
    giftBtn.textContent = "🎀 Desatar regalo";

    giftBtn.onclick = () => {
      giftBtn.style.display = "none";
      revealMessage("¡Feliz Navidad, Anahí! 🎄✨");
      launchConfetti();

      const voucher = document.createElement("div");
      voucher.className = "voucher-card";
      voucher.innerHTML = `
        <span class="voucher-tag">CUPÓN NAVIDEÑO</span>
        <strong>Una salida tranquila + un regalo pendiente</strong>
        <small>Válido cuando ya andes por acá y tengas un rato libre ✨</small>
      `;
      box.appendChild(voucher);
    };
    box.appendChild(giftBtn);

  } else if (type === "wish") {
    box.innerHTML = "<p>Si pudieras pedir un deseo navideño, ¿qué elegirías?</p>";
    ["Un viaje", "Un momento especial", "Un sueño cumplido"].forEach(choice => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => result.textContent = "Ojalá ese deseo encuentre su camino hasta ti. ✨";
      box.appendChild(b);
    });

  } else if (type === "choice") {
    box.innerHTML = "<p>¿Qué tarde elegirías?</p>";
    ["Película y chocolate caliente ☕", "Luces navideñas y paseo ✨", "Música y una charla 🎶"].forEach(choice => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => result.textContent = "Suena como un buen plan. ☕";
      box.appendChild(b);
    });

  } else {
    box.innerHTML = "<p>Elige una estrella para tu deseo:</p>";
    ["⭐", "🌟", "✨"].forEach(choice => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => result.textContent = "Que tu deseo brille fuerte y se haga realidad. " + choice;
      box.appendChild(b);
    });
  }

  box.appendChild(result);
  target.appendChild(box);
}

function launchConfetti() {
  const symbols = ["✨", "⭐", "🎄", "💛", "❄️"];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDuration = (Math.random() * 2 + 2.2) + "s";
    piece.style.animationDelay = (Math.random() * 0.6) + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4800);
  }
}

function hideModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (e) => { if (e.target === modal) hideModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideModal(); });

(function initSnow() {
  const canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 140 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.3 + 0.6,
    speedY: Math.random() * 0.85 + 0.25,
    speedX: (Math.random() - 0.5) * 0.4,
    opacity: Math.random() * 0.65 + 0.2,
    wobble: Math.random() * Math.PI * 2
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.wobble += 0.015;
      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.wobble) * 0.25;

      if (f.y > height) { f.y = -5; f.x = Math.random() * width; }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

(function initMusic() {
  const playlist = [
    "music/cancion1.mp3",
    "music/cancion2.mp3",
    "music/cancion3.mp3",
    "music/cancion4.mp3"
  ];

  const music = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle");
  const nextBtn = document.getElementById("music-next");
  if (!music || !toggleBtn || playlist.length === 0) return;

  let currentTrack = 0;
  let started = false;

  music.volume = 0.35;
  music.src = playlist[currentTrack];

  function playMusic() {
    music.play().then(() => {
      started = true;
      toggleBtn.textContent = "🎵";
      toggleBtn.classList.add("playing");
    }).catch(() => {});
  }

  function pauseMusic() {
    music.pause();
    toggleBtn.textContent = "🔇";
    toggleBtn.classList.remove("playing");
  }

  function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    music.src = playlist[currentTrack];
    playMusic();
  }

  music.addEventListener("ended", nextTrack);

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (music.paused) playMusic();
    else pauseMusic();
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      nextTrack();
    });
  }

  document.addEventListener("click", () => {
    if (!started && music.paused) playMusic();
  }, { once: true });
})();

(function initWelcomeDoor() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const doorBtn = document.getElementById("door-btn");
  const music = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle");

  if (!welcomeScreen || !doorBtn) return;

  doorBtn.addEventListener("click", () => {
    doorBtn.classList.add("swing");

    if (music && music.paused) {
      music.play().then(() => {
        if (toggleBtn) {
          toggleBtn.textContent = "🎵";
          toggleBtn.classList.add("playing");
        }
      }).catch(() => {});
    }

    setTimeout(() => {
      welcomeScreen.classList.add("opened");
    }, 380);
  });
})();


