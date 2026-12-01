
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

function showLove() {
  const message = document.getElementById("loveMessage");
  message.classList.remove("hidden");
  createHearts(20);
}

function openLetter() {
  const letter = document.getElementById("letter");
  const envelope = document.getElementById("envelope");

  letter.classList.toggle("hidden");

  envelope.innerHTML = letter.classList.contains("hidden")
    ? "💌"
    : "💖";

  if (!letter.classList.contains("hidden")) {
    createHearts(15);
  }
}

function createHearts(count) {
  const container = document.getElementById("hearts");

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["💗", "💕", "💖", "🌸", "💘"][
      Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
  }
}

function celebrate() {
  document.getElementById("finalMessage").innerHTML =
    "I LOVE YOU, KUNCHOLEEE...! 😘😘💋💋💗🌷✨";

  createHearts(60);
}

// A few floating hearts in the background
setInterval(() => {
  createHearts(1);
}, 1200);


const reasons = [
  {
    title: "Your beautiful smile 🌸",
    message: "Every time you smile, my world becomes brighter. I could look at that smile forever! ❤️",
    photos: [
      "photos/smile1.jpg",
      "photos/smile2.jpg",
      "photos/smile3.jpg",
      "photos/smile4.jpg"
    ]
  },
  {
    title: "Your cuteness 🧸",
    message: "How can someone be this adorable? You're my favourite!",
    photos: [
      "photos/cute1.jpg",
      "photos/cute2.jpg",
      "photos/cute3.jpg",
      "photos/cute4.jpg"
    ]
  },
  {
    title: "Your beautiful personality ✨",
    message: "There is nobody quite like you, Kunchol.",
    photos: [
      "photos/person1.jpg",
      "photos/person2.jpg"
    ]
  },
  {
    title: "My happy place 💗",
    message: "Every moment with you is precious.",
    photos: [
      "photos/memory1.jpg",
      "photos/memory2.jpg"
    ]
  }
];

function revealReason(index) {
  const reason = reasons[index];

  document.getElementById("photoTitle").textContent =
    reason.title;

  document.getElementById("photoMessage").textContent =
    reason.message;

  const gallery = document.getElementById("smileGallery");

  gallery.innerHTML = "";

  reason.photos.forEach((photo, i) => {
    const img = document.createElement("img");

    img.src = photo;
    img.alt = "Kunchol's beautiful memories " + (i + 1);

    gallery.appendChild(img);
  });

  document.getElementById("photoReveal").classList.remove("hidden");

  document.getElementById("photoReveal").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  createHearts(20);
}

function closePhoto() {
  document.getElementById("photoReveal").classList.add("hidden");
}


function showMemories() {
  const gallery = document.getElementById("memoriesGallery");

  gallery.classList.remove("hidden");

  gallery.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  createHearts(30);
}
