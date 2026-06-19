const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const message = document.getElementById("message");


let step = 1;
let thought = false;
let thought2 = false;


function render(text, answers) {

  question.innerHTML = text;
  buttons.innerHTML = "";
  message.innerHTML = "";


  answers.forEach(answer => {

    let btn = document.createElement("button");

    btn.innerHTML = answer.text;


    btn.onclick = () => answer.action();


    buttons.appendChild(btn);

  });

}



function start() {

  render(
    "Ти готовий? 😏",
    [
      {
        text: "Так ❤️",
        action: () => step2()
      },

      {
        text: "Ні 😈",
        action: moveButton
      }

    ]

  )

}

function moveButton(e) {

  let btn = event.target;

  btn.style.position = "absolute";

  btn.style.left = Math.random() * 80 + "%";
  btn.style.top = Math.random() * 80 + "%";

}


function step2() {


  render(
    "Ти даєш згоду на обійми? 🤗",
    [

      {
        text: "Так звісно ❤️",
        action: () => step3()
      },

      {
        text: "Ні",
        action: () => {

          message.innerHTML =
            "Ти дурачьок? 🤨";
        }

      },

      {
        text: "Подумаю 🤔",
        action: () => {

          thought = true;

          message.innerHTML =
            "Я тебе подумаю зараз 😠";

        }

      }

    ]

  )

}


function step3() {


  render(

    "Який колір тобі подобається більше? 🎨",

    [

      {
        text: "Білий 🤍",
        action: () => {
          wrongColor()
          if (thought) {
            thought2 = true;
          }
        }
      },

      {
        text: "Чорний 🖤",
        action: () => {
          wrongColor()
          if (thought) {
            thought2 = true;
          }
        }
      },

      {
        text: "Жовтий 💛",
        action: () => step4()
      }

    ]

  )


}



function wrongColor() {
  if (thought2) {
    message.innerHTML =
      "Краще думай 😌";
  } else if (thought) {
    message.innerHTML =
      "А от тут вже думай 😤";
  } else {
    message.innerHTML =
      "Подумай ще 😌";
  }

}




function step4() {

  render(

    `Що краще:
провести вечір разом чи виграти мільйон? 😏`,

    [

      {
        text: "Вечір разом ❤️",
        action: () => {
          message.innerHTML =
            "Тут всі відповіді правильні 😏";
          setTimeout(() => step5(), 2000);
        }
      },
      {
        text: "Мільйон 💰",
        action: () => {
          message.innerHTML =
            "Тут всі відповіді правильні 😏";
          setTimeout(() => step5(), 2000);
        }
      }

    ]

  )

}


function step5() {

  render(
    "Солодке чи солоне? 🍭🧂",
    [
      {
        text: "Солодке 🍭",
        action: () => step6()
      },
      {
        text: "Солоне 🧂",
        action: () => step6()
      }
    ]
  )
}

function step6() {

  render(
    "Ранній підйом чи пізній сон? ⏰😴",
    [
      {
        text: "Ранній підйом ⏰",
        action: () => step7()
      },
      {
        text: "Пізній сон ⏰",
        action: () => step7()
      }
    ]
  )
}

function step7() {

  render(
    "Спробувати і жалкувати чи не спробувати і жалкувати? 🤔",
    [
      {
        text: "Спробувати і жалкувати 🤔",
        action: () => step8()
      },
      {
        text: "Не спробувати і жалкувати 🤔",
        action: () => step8()
      }
    ]
  )
}

function step8() {

  render(
    "А ти ще довго будеш чекати чи обіймеш нарешті? 🤗",
    [
      {
        text: "Чекати 🕒",
        action: () => countdown()
      },
      {
        text: "Обійняти 🤗",
        action: () => final()
      }
    ]
  )
}


function countdown() {

  let seconds = 5;

  question.innerHTML = `Обійми через ${seconds}... 🤗`;

  buttons.innerHTML = "";

  let timer = setInterval(() => {

    seconds--;

    question.innerHTML = `Обійми через ${seconds}... 🤗`;

    if (seconds === 0) {

      clearInterval(timer);
      final();

    }

  }, 1000);

}


function final() {

  question.innerHTML =
    "Ти пройшов тест 🎉❤️";

  buttons.innerHTML = "";

  message.innerHTML =
    "Твій приз: я виконаю будь-яке твоє бажання 🤗";

}



start();