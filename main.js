
function toggleSound(video) {
  video.classList.add('active');
  video.muted = false;
  video.play();
}


document.addEventListener('click', function(e) {
  const videos = document.querySelectorAll('.video-row video.active');
  videos.forEach(video => {
    
    if (!video.contains(e.target)) {
      video.classList.remove('active');
      video.muted = true;
    }
  });
});

const imagesData = [
  { src: "img1.jpg", text: "tactical boots" },
  { src: "img2.jpg", text: "G-d brand" },
  { src: "img3.jpg", text: "timberland" },
  { src: "img4.jpg", text: "nice brand" },
  { src: "img5.jpg", text: "see me" },
  { src: "img6.jpg", text: "fashion" },
  { src: "img7.jpg", text: "danner" },
  { src: "img8.jpg", text: "shik " },
  { src: "img9.jpg", text: "black color" },
  { src: "img10.jpg", text: "" },
  { src: "img11.jpg", text: "nice me" },
  { src: "img12.jpg", text: "timberland" },
  { src: "img13.jpg", text: "asos disign" },
  { src: "img14.jpg", text: "fashion" },
  { src: "img15.jpg", text: "fashion" },
  { src: "img16.jpg", text: "sport time" },
  { src: "img17.jpg", text: "nrui" },
  { src: "img18.jpg", text: "jintu" },
  { src: "img19.jpg", text: "fashion" },
  { src: "img20.jpg", text: "chenel" },
 
];

let currentIndex = 0;
const galleryGrid = document.getElementById("galleryGrid");

function renderGallery() {
  galleryGrid.innerHTML = "";

  for (let i = currentIndex; i < currentIndex + 4; i++) {
    if (imagesData[i]) {
      galleryGrid.innerHTML += `
        <div class="img-box">
          <img src="${imagesData[i].src}">
          <div class="overlay">${imagesData[i].text}</div>
        </div>
      `;
    }
  }
}

function next() {
  if (currentIndex + 4 < imagesData.length) {
    currentIndex += 4;
    renderGallery();
  }
}

function prev() {
  if (currentIndex - 4 >= 0) {
    currentIndex -= 4;
    renderGallery();
  }
}

renderGallery();

const home = document.getElementById('home');
const images = ['121.jpg', '122.jpg', '124.jpg','123.jpg']; 
let current = 0;

setInterval(() => {
  current++;
  if (current >= images.length) current = 0;
  home.style.backgroundImage = `url('${images[current]}')`;
}, 3000); 