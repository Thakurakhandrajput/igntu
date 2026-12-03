const requestedName = new URLSearchParams(window.location.search).get("name");
const recipientName = requestedName?.trim().slice(0, 40);

if (recipientName) {
  document.querySelectorAll(".recipient-name").forEach((element) => {
    element.textContent = recipientName;
  });
  document.title = `Happy Birthday ${recipientName}!`;
}

const status = document.querySelector("#status");
const song = document.querySelector(".birthday-song");
const musicButton = document.querySelector("#play");
const cake = document.querySelector(".cake");
const balloonStage = document.querySelector(".balloon-stage");

function revealButton(id) {
  document.querySelector(`#${id}`).hidden = false;
}

document.querySelector("#turn_on").addEventListener("click", (event) => {
  document.body.classList.add("lights-on");
  document.querySelectorAll(".light-bulb").forEach((bulb) => {
    bulb.classList.add("is-glowing");
  });
  event.currentTarget.hidden = true;
  revealButton("play");
  status.textContent = "The lights are on. Now let’s add a little music.";
});

musicButton.addEventListener("click", async () => {
  if (!song.paused) {
    song.pause();
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.innerHTML = '<span class="control-icon" aria-hidden="true">♫</span> Play music';
    status.textContent = "Music paused. Tap play whenever you like.";
    return;
  }

  try {
    await song.play();
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.innerHTML = '<span class="control-icon" aria-hidden="true">♫</span> Pause music';
    revealButton("bannar_coming");
    status.textContent = "A little birthday soundtrack, coming right up.";
  } catch {
    status.textContent = "Music could not start. Check your audio settings and try again.";
  }
});

document.querySelector("#bannar_coming").addEventListener("click", (event) => {
  document.querySelector(".birthday-banner").classList.add("is-visible");
  event.currentTarget.hidden = true;
  revealButton("balloons_flying");
  status.textContent = "Looking festive already. Let’s release the balloons.";
});

document.querySelector("#balloons_flying").addEventListener("click", (event) => {
  balloonStage.classList.add("is-released");
  event.currentTarget.hidden = true;
  revealButton("cake_fadein");
  status.textContent = "Up they go! Every birthday needs a cake.";
});

document.querySelector("#cake_fadein").addEventListener("click", (event) => {
  cake.classList.add("is-visible");
  event.currentTarget.hidden = true;
  revealButton("light_candle");
  status.textContent = "The cake is ready. Let’s light the candle.";
});

document.querySelector("#light_candle").addEventListener("click", (event) => {
  cake.classList.add("is-lit");
  event.currentTarget.hidden = true;
  revealButton("wish_message");
  status.textContent = "Make a wish and get ready to blow out the candle.";
});

document.querySelector("#wish_message").addEventListener("click", (event) => {
  document.querySelector("#birthday-message").classList.add("is-visible");
  balloonStage.classList.add("is-wished");
  event.currentTarget.hidden = true;
  revealButton("story_button");
  status.textContent = `Happy Birthday, ${recipientName || "birthday star"}!`;
});

document.querySelector("#story_button").addEventListener("click", (event) => {
  const story = document.querySelector("#story");
  story.classList.add("is-open");
  event.currentTarget.hidden = true;
  status.textContent = "A little birthday message, just for you.";
  story.scrollIntoView({ behavior: "smooth", block: "center" });
});
