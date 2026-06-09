const card = document.getElementById("card");
const btn = document.getElementById("celebrateBtn");

btn.addEventListener("click", () => {

  card.classList.add("animate-hidden");

  setTimeout(() => {
    card.innerHTML = `
      <h1>💖 Our Memories 💖</h1>

      <p>
        Every moment with you is special ❤️
        Hover on pictures to see memories ✨
      </p>

      <div class="memory-gallery">

        <div class="memory-box">
          <img   src="img1.jpg" >
        </div>

        <div class="memory-box">
          <img 
            src="img2.jpg"
            onmouseover="this.src='img4.jpg'"
            onmouseout="this.src='img3.jpg'"
          >
        </div>

        <div class="memory-box">
          <img 
            src="img4.jpg"
            onmouseover="this.src='img2.jpg'"
            onmouseout="this.src='img3.jpg'"
          >
        </div>

      </div>
    `;

    card.classList.remove("animate-hidden");
  }, 500);

  for (let i = 0; i < 15; i++) {
    createBalloon();
  }
});

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  const colors = [
    "#ff4757",
    "#2ed573",
    "#1e90ff",
    "#ffa502",
    "#9b59b6"
  ];

  balloon.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];

  balloon.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 7000);
}