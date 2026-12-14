//JavaScript Document

const videoPart1 = [
	{ src: "videos/getUp5.mp4", caption: "Inciting Incident" },
					{ src: "videos/getUp1.mp4", caption: "The road stretches out." },
					{ src: "videos/getUp2.mp4", caption: "Take the bold first step." },
					{ src: "videos/getUp3.mp4", caption: "The open road calls." },
					{ src: "videos/getUp4.mp4", caption: "New paths open." }
];

const videoPart2 = 		[
	{ src: "videos/walk1.mp4", caption: "Boots crunched on the path." },
					{ src: "videos/walk2.mp4", caption: "Tread lightly." },
					{ src: "videos/walk3.mp4", caption: "Footsteps keep a steady rhythm." },
					{ src: "videos/walk4.mp4", caption: "Keep moving forword." },
					{ src:"videos/walk6.mp4", caption: "Forword to unknow lands." }
]

const videoPart3 = 		[
	{src: "videos/arive1.mp4", caption:"The logn journey ends." },
					{ src: "videos/arive2.mp4", caption: "The serch ends." },
					{ src: "videos/arive3.mp4", caption: "Peace is reached." },
					{src: "videos/arive4.mp4", caption: "Footsteps finally end" },
					{ src: "videos/arive5.mp4", caption: "Never stop serching for knowlege." }
];

const musicTracks = [
	"sounds/Band.mp3",
	"sounds/feelGood.mp3",
	"sounds/rain.mp3"
];

const generateBtn = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText"); // NEW
const bgMusic = document.getElementById("bgMusic");
const replayBtn = document.getElementById("replayBtn");

function picker(array) {
	const randomIndex = Math.floor(Math.random() * array.length);
	console.log("Random word:", array[randomIndex]);
	return array[randomIndex];
}

generateBtn.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);

let playlist = []; // creates an empty array
let currentIndex = 0;

function buildVideo() {
	//titleOverlay.style.display = "none";
// REMOVED
	titleOverlay.classList.add("playing");
// NEW
	player.classList.add("fullscreen");
	replayBtn.style.display = "none";

	
// START MUSIC
	if (bgMusic) {
		bgMusic.src = picker(musicTracks); // random music pick
		bgMusic.currentTime = 0;
		bgMusic.volume = 1;
		bgMusic.play().catch(err => {
			console.warn("Music play interrupted:", err);
		});
}
	
	playlist = [
		picker(videoPart1),
		picker(videoPart2),
		picker(videoPart3),
];
	
	currentIndex = 0;
	playCurrent();
}

function playCurrent() {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
titleText.textContent = current.caption;
	
	player.src = current.src;
	player.load();
	player.play().catch(err => {
		console.warn("Play interrupted (autoplay policy?):", err);
	});
}
function fadeOutMusic() {
	if (!bgMusic) return;
	
	const fadeDuration = 3000; 		// total fade time in ms
	const steps = 30; 				// number of volume steps
	const stepTime = fadeDuration / steps;
	const volumeStep = bgMusic.volume / steps;
	
	const fadeInterval = setInterval(() => {
		// Reduce volume but never go below 0
		bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
		
		if (bgMusic.volume <= 0.01) {
			bgMusic.volume = 0;
			bgMusic.pause();
			clearInterval(fadeInterval);
		}
	}, stepTime);
}
	
	
// Advance when a video ends
player.addEventListener("ended", () => {
	currentIndex++;
	if (currentIndex < playlist.length) {
		playCurrent();
	} else {
		console.log("All three parts finished.");
		fadeOutMusic();
		replayBtn.style.display = "block";

	}
});