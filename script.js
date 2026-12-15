const heroInstance = {
  heroName: "Лицар Артур",
  health: 100
};

function renderHeroState(consoleMessage) {
  document.getElementById("stateName").textContent = `"${heroInstance.heroName}"`;
  document.getElementById("stateHp").textContent = heroInstance.health;
  document.getElementById("unityConsole").textContent = `[Unity Console]: ${consoleMessage}`;

  const hpFill = document.getElementById("hpFill");
  hpFill.style.width = `${heroInstance.health}%`;

  if (heroInstance.health > 50) {
    hpFill.style.backgroundColor = "#16a34a";
  } else if (heroInstance.health > 25) {
    hpFill.style.backgroundColor = "#f59e0b";
  } else {
    hpFill.style.backgroundColor = "#dc2626";
  }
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