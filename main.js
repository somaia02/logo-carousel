const track = document.getElementById('carousel-track');
const trackContainer = document.getElementById('carousel-container');

// Folder path (adjust if needed)
// const imageFolder = 'logos/';

// Example: simulate loading from server
// In a real app, this could be fetched from your backend
const logoFiles = [
  'https://images.unsplash.com/photo-1495231916356-a86217efff12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1497321697169-1ca9f1c8a253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1518949396226-d2cd9ab6889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1525279492539-c1ad5b5474a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1528907298109-e64971adc8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1495231916356-a86217efff12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1497321697169-1ca9f1c8a253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1518949396226-d2cd9ab6889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1525279492539-c1ad5b5474a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1528907298109-e64971adc8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI0NDEyNjd8&ixlib=rb-4.1.0&q=80&w=400'
];

// Dynamically insert images
function loadLogos(files) {
  files.forEach(file => {
    const img = document.createElement('img');
    img.src = file;
    img.alt = file;
    track.appendChild(img);
  });

  // Duplicate content for seamless infinite scroll
  const newTrack = track.cloneNode(true);
  trackContainer.appendChild(newTrack);
}

// Load on page start
loadLogos(logoFiles);
