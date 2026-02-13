const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const ul = document.querySelector('#playlists-grid');

playlists.forEach(playlist => {
  const playlistLi = document.createElement('li');
  const playlistImg = document.createElement('img');
  const playlistP = document.createElement('p');

  playlistLi.classList.add('playlist-card');
  playlistLi.dataset.title = playlist.title;

  playlistImg.src = playlist.image
  playlistImg.alt = `${playlist.title} playlist cover`
  playlistP.textContent = playlist.title;

  playlistLi.append(playlistImg, playlistP);
  ul.append(playlistLi);
});

ul.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');
  if (!clickedLi) return;

  const previousSelected = document.querySelector('.selected')
  if (previousSelected) previousSelected.classList.remove('selected')

  clickedLi.classList.add('selected')
  
  const nowPlayingTitle = document.querySelector('#now-playing-title');
  nowPlayingTitle.textContent = clickedLi.dataset.title;
});



