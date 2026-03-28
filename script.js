const results = {
  matcha: {
    title: 'ТЫ — МАТЧА',
    subtitle: 'Спокойная эстетика и внутренняя гармония.',
    description:
      'Ты тонко чувствуешь атмосферу, любишь красивые детали и не терпишь лишнего шума. В тебе есть мягкость, осознанность и ощущение, что с тобой всё становится чуть красивее и спокойнее.',
    tags: ['эстетика', 'баланс', 'нежность']
  },
  coffee: {
    title: 'ТЫ — КОФЕ',
    subtitle: 'Энергия, характер и уверенное движение вперёд.',
    description:
      'Ты умеешь собраться, быстро включиться в дела и держать темп. В тебе чувствуется сила, самостоятельность и яркая внутренняя мотивация. Ты не про суету, а про настоящую энергию.',
    tags: ['драйв', 'цель', 'сила']
  },
  cocoa: {
    title: 'ТЫ — КАКАО',
    subtitle: 'Уют, тепло и ощущение безопасности.',
    description:
      'Ты человек, рядом с которым хочется выдохнуть. Твоя суперсила — мягкость, забота и умение создавать комфортную атмосферу. В тебе есть спокойное тепло, которое очень цепляет.',
    tags: ['уют', 'забота', 'тепло']
  },
  lemonade: {
    title: 'ТЫ — ЛИМОНАД',
    subtitle: 'Свежесть, лёгкость и солнечное настроение.',
    description:
      'Ты про свободу, спонтанность и ощущение лета даже в обычный день. С тобой легко, весело и живо. Ты быстро зажигаешь настроение и умеешь делать момент ярче.',
    tags: ['лёгкость', 'свежесть', 'радость']
  },
  sparkling: {
    title: 'ТЫ — ИГРИСТОЕ',
    subtitle: 'Праздник, блеск и эффектное присутствие.',
    description:
      'Ты умеешь производить впечатление и приносишь с собой эмоцию. В тебе есть особая яркость, немного дерзости и любовь к красивым моментам. Ты не фон — ты событие.',
    tags: ['блеск', 'эмоции', 'эффектность']
  }
};

const form = document.getElementById('quizForm');
const resultSection = document.getElementById('resultSection');
const resultTitle = document.getElementById('resultTitle');
const resultSubtitle = document.getElementById('resultSubtitle');
const resultDescription = document.getElementById('resultDescription');
const resultTags = document.getElementById('resultTags');
const resetBtn = document.getElementById('resetBtn');

function smoothScroll(target) {
  const section = document.querySelector(target);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.querySelectorAll('[data-scroll]').forEach((element) => {
  element.addEventListener('click', () => {
    smoothScroll(element.dataset.scroll);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const counts = {
    matcha: 0,
    coffee: 0,
    cocoa: 0,
    lemonade: 0,
    sparkling: 0
  };

  for (const value of formData.values()) {
    if (counts[value] !== undefined) {
      counts[value] += 1;
    }
  }

  const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const result = results[winner];

  resultTitle.textContent = result.title;
  resultSubtitle.textContent = result.subtitle;
  resultDescription.textContent = result.description;
  resultTags.innerHTML = result.tags.map((tag) => `<span>${tag}</span>`).join('');

  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

resetBtn.addEventListener('click', () => {
  form.reset();
  resultSection.classList.add('hidden');
  smoothScroll('#quiz');
});
