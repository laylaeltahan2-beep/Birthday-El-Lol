let currentQuestion = 0;

// الأسئلة
const questions = [
  {
    q: "1) بتحب إيه أكتر؟",
    options: [
      {text:"برشلونة", correct:false},
      {text:"المكرونة البشاميل", correct:false},
      {text:"أنا ❤️", correct:true}
    ]
  },
  {
    q: "2) لو قولتلك تعبانه ومش قادرة أعمل أكل؟",
    options: [
      {text:"هتطلب وتاكل لوحدك", correct:false},
      {text:"هتروح عند طنط تاكل عندها", correct:false},
      {text:"هتطلبلنا أكل وتيجي وتجبلي حاجة حلوة", correct:true}
    ]
  },
  {
    q: "3) لو بوظتلك حاجة؟",
    options: [
      {text:"هتتخانق معايا", correct:false},
      {text:"هتقولي فداكي ألف حاجة ❤️", correct:true},
      {text:"هتخاصمني", correct:false}
    ]
  }
];

// 🎬 start
function startSite(){
  document.getElementById("intro").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  loadQuestion();
}

// ❓ load question
function loadQuestion(){

  if(currentQuestion >= questions.length){

    document.getElementById("quiz").style.display = "none";
    document.getElementById("final").style.display = "block";

    startParty();
    createFloating();

    let song = document.getElementById("song");
    song.play();

    return;
  }

  let q = questions[currentQuestion];

  document.getElementById("question").innerHTML = q.q;

  let html = "";

  q.options.forEach(opt=>{
    html += `<button onclick="selectAnswer(${opt.correct})">${opt.text}</button>`;
  });

  document.getElementById("options").innerHTML = html;
}

// ❓ answer
function selectAnswer(isCorrect){

  if(isCorrect){
    currentQuestion++;
    document.getElementById("result").innerHTML = "✅ صح ❤️";

    setTimeout(()=>{
      document.getElementById("result").innerHTML = "";
      loadQuestion();
    },700);

  } else {

    document.getElementById("result").innerHTML = "❌ طب مفيش عيد ميلاد 🎂";

    setTimeout(()=>{
      alert("💔 مفيش عيد ميلاد دلوقتي!");
    },300);

    currentQuestion = 0;
    loadQuestion();
  }
}

// 🎉 كونفيتي
function startParty(){

  for(let i=0;i<120;i++){
    let el = document.createElement("div");
    el.innerHTML = "🎉";
    el.style.position = "fixed";
    el.style.left = Math.random()*100 + "vw";
    el.style.top = "-20px";
    el.style.fontSize = "25px";
    document.body.appendChild(el);

    setTimeout(()=>{
      el.style.top = "100vh";
      el.style.transition = "3s linear";
    },100);
  }
}

// 💖 قلوب و 😍 طايرين
function createFloating(){

  const emojis = ["❤️","😍","💖","💕"];

  setInterval(()=>{
    let el = document.createElement("div");

    el.classList.add("floating");
    el.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    el.style.left = Math.random()*100 + "vw";
    el.style.fontSize = (20 + Math.random()*25) + "px";
    el.style.animationDuration = (4 + Math.random()*4) + "s";

    document.body.appendChild(el);

    setTimeout(()=>{
      el.remove();
    },8000);

  },300);
}