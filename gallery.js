const viewer = document.querySelector('#viewer');
const viewerImage = viewer.querySelector('img');
const counter = document.querySelector('#counter');
let category = 'photo';
let activeIndex = 0;

function galleryLabel(kind, index) {
  return (kind === 'photo' ? 'Photograph ' : 'Graphic design ') + (index + 1);
}

function asset(kind, name, thumbnail = false) {
  return 'assets/' + kind + '/' + name + (thumbnail ? '-thumb' : '') + '.webp';
}

function showImage(index) {
  const items = catalog[category];
  activeIndex = (index + items.length) % items.length;
  viewerImage.src = asset(category, items[activeIndex][0]);
  viewerImage.alt = galleryLabel(category, activeIndex);
  counter.textContent = (activeIndex + 1) + ' / ' + items.length;
}

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const kind = gallery.dataset.gallery;
  const fragment = document.createDocumentFragment();

  for (const [index, [name, width, height]] of catalog[kind].entries()) {
    const button = document.createElement('button');
    const image = document.createElement('img');
    button.type = 'button';
    button.dataset.index = index;
    button.setAttribute('aria-label', 'View ' + galleryLabel(kind, index).toLowerCase());
    image.src = asset(kind, name, true);
    image.alt = '';
    image.width = width;
    image.height = height;
    image.loading = 'lazy';
    image.decoding = 'async';
    button.append(image);
    fragment.append(button);
  }

  gallery.append(fragment);
  gallery.addEventListener('click', event => {
    const tile = event.target.closest('button[data-index]');
    if (!tile) return;
    category = kind;
    showImage(Number(tile.dataset.index));
    viewer.showModal();
  });
}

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
