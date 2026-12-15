const heroInstance = {
  heroName: "Лицар Артур",
  health: 100
};

// Масив у оперативній пам'яті (очищується при перезавантаженні сторінки)
const savedHeroes = [];

function getHpColor(hp) {
  if (hp > 50) return "#16a34a";
  if (hp > 25) return "#f59e0b";
  return "#dc2626";
}

function renderHeroState(consoleMessage) {
  document.getElementById("stateName").textContent = `"${heroInstance.heroName}"`;
  document.getElementById("stateHp").textContent = heroInstance.health;
  document.getElementById("unityConsole").textContent = `[Unity Console]: ${consoleMessage}`;

  const hpFill = document.getElementById("hpFill");
  hpFill.style.width = `${heroInstance.health}%`;
  hpFill.style.backgroundColor = getHpColor(heroInstance.health);
}

function updateName() {
  const input = document.getElementById("nameInput");
  const newName = input.value.trim();
  if (!newName) {
    alert("Будь ласка, введіть ім’я героя!");
    return;
  }
  heroInstance.heroName = newName;
  renderHeroState(`heroInstance.heroName = "${newName}"; -> Поле оновлено.`);
}

function callDamage() {
  heroInstance.health = Math.max(0, heroInstance.health - 25);
  renderHeroState(
    `${heroInstance.heroName} отримав шкоду: 25. Залишок HP: ${heroInstance.health}`
  );
}

function callHeal() {
  heroInstance.health = Math.min(100, heroInstance.health + 20);
  renderHeroState(
    `${heroInstance.heroName} відновив сили: +20. Залишок HP: ${heroInstance.health}`
  );
}

function resetHero() {
  heroInstance.heroName = "Лицар Артур";
  heroInstance.health = 100;
  document.getElementById("nameInput").value = "Лицар Артур";
  renderHeroState(`new Hero() -> Створено новий екземпляр у пам’яті (health = 100).`);
}

function saveHeroToScene() {
  const input = document.getElementById("nameInput");
  const currentInputName = input.value.trim();
  if (currentInputName) {
    heroInstance.heroName = currentInputName;
  }

  // Зберігаємо копію стану об'єкта на момент додавання до списку
  const heroSnapshot = {
    id: savedHeroes.length + 1,
    heroName: heroInstance.heroName,
    health: heroInstance.health
  };

  savedHeroes.push(heroSnapshot);
  renderSavedHeroes();
  renderHeroState(
    `Instantiate(Hero) -> Екземпляр #${heroSnapshot.id} "${heroSnapshot.heroName}" (health = ${heroSnapshot.health}) додано на сцену.`
  );
}

function clearSavedHeroes() {
  savedHeroes.length = 0;
  renderSavedHeroes();
  renderHeroState(`Сцену очищено: усі збережені екземпляри об’єктів видалено з пам’яті.`);
}

function renderSavedHeroes() {
  const listEl = document.getElementById("heroesList");
  const emptyMsgEl = document.getElementById("emptySceneMsg");
  const countEl = document.getElementById("heroesCount");

  countEl.textContent = savedHeroes.length;
  listEl.innerHTML = "";

  if (savedHeroes.length === 0) {
    emptyMsgEl.style.display = "block";
    return;
  }

  emptyMsgEl.style.display = "none";

  savedHeroes.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "hero-list-item";

    const color = getHpColor(item.health);

    li.innerHTML = `
      <div class="hero-item-info">
        <span class="hero-index">Об’єкт #${index + 1}</span>
        <strong>${escapeHtml(item.heroName)}</strong>
        <code class="hero-meta">new Hero() { health = ${item.health} }</code>
      </div>
      <div class="hero-item-hp">
        <span class="hp-badge" style="color: ${color}; border-color: ${color};">
          ${item.health} / 100 HP
        </span>
        <div class="mini-hp-bar">
          <div class="mini-hp-fill" style="width: ${item.health}%; background-color: ${color};"></div>
        </div>
      </div>
    `;

    listEl.appendChild(li);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function checkQuiz() {
  const answers = {
    q1: {
      correct: "b",
      okMsg: "Правильно! Скрипт EnemyBot.cs — це єдиний шаблон (клас), а кожен робот на сцені — його окремий екземпляр (об’єкт).",
      badMsg: "Не зовсім. Згадайте Блок 1: скрипт описує креслення (клас), а конкретні персонажі на сцені — це об’єкти."
    },
    q2: {
      correct: "a",
      okMsg: "Точно! Змінна зберігає числове значення стану персонажа, отже це поле (властивість) класу.",
      badMsg: "Помилка. Дії описуються методами з круглими дужками (), а змінні всередині класу — це поля."
    },
    q3: {
      correct: "b",
      okMsg: "Чудово! 100 - 25 - 25 = 50. Кожен виклик методу TakeDamage(25) змінює поле health цього екземпляра.",
      badMsg: "Перевірте обчислення: виклик методу двічі поспіль віднімає 25 двічі (100 - 25 - 25 = 50)."
    },
    q4: {
      correct: "b",
      okMsg: "Саме так! Кожен об’єкт у пам’яті має власні незалежні значення полів, навіть якщо вони створені за одним класом.",
      badMsg: "Неправильно. Спільним є лише креслення (клас), але поля (здоров’я, ім’я) у кожного об’єкта індивідуальні."
    }
  };

  let score = 0;

  for (let i = 1; i <= 4; i++) {
    const key = `q${i}`;
    const selected = document.querySelector(`input[name="${key}"]:checked`);
    const fb = document.getElementById(`fb${i}`);

    if (!selected) {
      fb.className = "feedback bad";
      fb.textContent = "Оберіть один із варіантів відповіді, щоб отримати пояснення.";
      continue;
    }

    if (selected.value === answers[key].correct) {
      score++;
      fb.className = "feedback ok";
      fb.textContent = answers[key].okMsg;
    } else {
      fb.className = "feedback bad";
      fb.textContent = answers[key].badMsg;
    }
  }

  const banner = document.getElementById("scoreBanner");
  banner.style.display = "block";
  banner.textContent = `Ваш результат: ${score} із 4 балів (${score * 25}%). ${
    score >= 3
      ? "Вітаємо! Базові поняття ООП засвоєно успішно."
      : "Рекомендуємо ще раз протестувати тренажер у Блоці 3 і повторити спробу."
  }`;
}
