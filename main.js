const track = document.getElementById('carousel-track');

// Dynamically insert images
fetch("https://api.github.com/repos/somaia02/logo-carousel/contents/logos")
.then(res => res.json())
.then(images => {
  console.log(images);
  images.forEach(file => {
    console.log(file.url)
    const img = document.createElement('img');
    img.src = file.download_url;
    img.alt = file.name;
    track.appendChild(img);
  });
  images.forEach(file => {
    console.log(file.url)
    const img = document.createElement('img');
    img.src = file.download_url;
    img.alt = file.name;
    track.appendChild(img);
  });
  
});
