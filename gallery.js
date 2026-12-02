const gallery = document.querySelector('#gallery');
const more = document.querySelector('#more');
const viewer = document.querySelector('#viewer');
const viewerImage = viewer.querySelector('img');
const counter = document.querySelector('#counter');
const filters = document.querySelectorAll('[data-category]');
const pageSize = 16;
const suggestedPhotos = ['07', '27', '36', '16', '09', '35', '13', '44'];
const photos = new Map(catalog.photo.map(item => [item[0], item]));
catalog.photo = [...suggestedPhotos.map(name => photos.get(name)),
  ...catalog.photo.filter(([name]) => !suggestedPhotos.includes(name))];

let category = 'photo';
let visible = 0;
let activeIndex = 0;

function galleryLabel(index) {
  return (category === 'photo' ? 'Photograph ' : 'Graphic design ') + (index + 1);
}

function asset(name, thumbnail = false) {
  return 'assets/' + category + '/' + name + (thumbnail ? '-thumb' : '') + '.webp';
}

function addImages() {
  const items = catalog[category];
  const end = Math.min(visible + pageSize, items.length);
  const firstNew = visible;
  const fragment = document.createDocumentFragment();
  for (; visible < end; visible += 1) {
    const [name, width, height] = items[visible];
    const button = document.createElement('button');
    const image = document.createElement('img');
    button.type = 'button';
    button.dataset.index = visible;
    button.setAttribute('aria-label', 'View ' + galleryLabel(visible).toLowerCase());
    image.src = asset(name, true);
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = width;
    image.height = height;
    button.append(image);
    fragment.append(button);
  }
  gallery.append(fragment);
  if (document.activeElement === more && gallery.children[firstNew]) {
    gallery.children[firstNew].focus();
  }
  more.hidden = visible >= items.length;
}

function showImage(index) {
  const items = catalog[category];
  activeIndex = (index + items.length) % items.length;
  viewerImage.src = asset(items[activeIndex][0]);
  viewerImage.alt = galleryLabel(activeIndex);
  counter.textContent = (activeIndex + 1) + ' / ' + items.length;
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    if (category === filter.dataset.category) return;
    category = filter.dataset.category;
    for (const control of filters) {
      control.setAttribute('aria-pressed', control === filter);
    }
    visible = 0;
    gallery.replaceChildren();
    gallery.classList.toggle('design', category === 'design');
    addImages();
  });
}

gallery.addEventListener('click', event => {
  const tile = event.target.closest('button[data-index]');
  if (!tile) return;
  showImage(Number(tile.dataset.index));
  viewer.showModal();
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
  if (event.key === 'ArrowRight') showImage(activeIndex + 1);
});
document.querySelector('#previous').addEventListener('click', () => showImage(activeIndex - 1));
document.querySelector('#next').addEventListener('click', () => showImage(activeIndex + 1));
document.querySelector('#close').addEventListener('click', () => viewer.close());
more.addEventListener('click', addImages);
addImages();

