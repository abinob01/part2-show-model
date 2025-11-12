'use strict';

const btnShowModel = document.querySelectorAll('.show-modal');
const form = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeBtn = document.querySelector('.closeBtn');

for (let i = 0; i < btnShowModel.length; i++) {
  btnShowModel[i].addEventListener('click', function () {
    form.classList.remove('hidden');
    overlay.classList.remove('hidden');
  });
}

closeBtn.addEventListener('click', function () {
  form.classList.add('hidden');
  overlay.classList.add('hidden');
});

overlay.addEventListener('click', function () {
  form.classList.add('hidden');
  overlay.classList.add('hidden');
});

// document.addEventListener('keydown', function (e) {
//   if (e.key === 'Escape' && !form.classList.contains('hidden')) {
//     form.classList, add('hidden');
//     overlay.classList.add('hidden');
//   }
// });
