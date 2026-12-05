const periods = [
  {title:"Life in the Stone Age",kicker:"THE EARLIEST PEOPLE",text:"Stone Age people were hunter-gatherers. They made tools from stone and bone, then began to farm crops and keep animals.",icon:"🪨",label:"STONE AGE",factOne:"<strong>Did you know?</strong> Stonehenge was built in stages over many centuries.",factTwo:"<strong>Key skill:</strong> Using evidence to discover the past.",color:"#9bb1ce"},
  {title:"Life under Roman rule",kicker:"ROME COMES TO BRITAIN",text:"The Romans invaded Britain in AD 43. They built roads, forts and towns, and introduced new foods, buildings and ways of life.",icon:"🏛️",label:"ROMANS",factOne:"<strong>Did you know?</strong> Roman roads were built to be straight and strong.",factTwo:"<strong>Key skill:</strong> Spotting how life changed after an invasion.",color:"#b7c7a1"},
  {title:"The Viking world",kicker:"RAIDERS, TRADERS & SETTLERS",text:"Vikings travelled by longship from Scandinavia. They raided monasteries, traded goods and eventually settled in Britain.",icon:"⛵",label:"VIKINGS",factOne:"<strong>Did you know?</strong> Viking longships were designed for speed and shallow water.",factTwo:"<strong>Key skill:</strong> Comparing different interpretations.",color:"#829fba"},
  {title:"Britain then and now",kicker:"THE AGE OF CHANGE",text:"From the steam engine to the internet, modern inventions transformed how people travel, communicate and live.",icon:"📷",label:"MODERN BRITAIN",factOne:"<strong>Did you know?</strong> The first powered flight happened in 1903.",factTwo:"<strong>Key skill:</strong> Using sources to compare then and now.",color:"#d4a083"}
];

const periodButtons = document.querySelectorAll(".period");
const periodCard = document.getElementById("periodCard");
periodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.period);
    const period = periods[index];
    periodButtons.forEach((item) => { item.classList.remove("active"); item.setAttribute("aria-selected","false"); });
    button.classList.add("active"); button.setAttribute("aria-selected","true");
    document.getElementById("periodCount").textContent = index + 1;
    document.getElementById("visualIcon").textContent = period.icon;
    document.getElementById("visualLabel").textContent = period.label;
    document.getElementById("periodVisual").style.background = period.color;
    document.getElementById("cardKicker").textContent = period.kicker;
    document.getElementById("periodTitle").textContent = period.title;
    document.getElementById("periodText").textContent = period.text;
    document.getElementById("factOne").innerHTML = period.factOne;
    document.getElementById("factTwo").innerHTML = period.factTwo;
    periodCard.animate([{opacity:.5,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:260});
  });
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(isOpen));
});
document.querySelectorAll(".nav-links a").forEach((link) => link.addEventListener("click",()=>navLinks.classList.remove("open")));

const modal = document.getElementById("objectModal");
document.querySelectorAll(".object-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.getElementById("modalPeriod").textContent = card.dataset.period;
    document.getElementById("modalTitle").textContent = card.dataset.title;
    document.getElementById("modalText").textContent = card.dataset.text;
    modal.showModal();
  });
});
document.querySelector(".modal-close").addEventListener("click",()=>modal.close());
document.querySelector(".modal-button").addEventListener("click",()=>modal.close());
modal.addEventListener("click",(event)=>{ if(event.target===modal) modal.close(); });

const videoChapters = [
  {period:"STONE AGE",icon:"🪨",title:"The Stone Age",caption:"People hunted, gathered and made tools from stone.",narration:"Long ago, Stone Age people hunted animals and gathered plants for food. They made tools from stone and bone. Later, some people began farming and building homes. Stonehenge was built over many centuries.",sky:"#91abc8"},
  {period:"ROMANS",icon:"🏛️",title:"The Romans in Britain",caption:"The Romans arrived in AD 43 and built roads, forts and towns.",narration:"The Roman army invaded Britain in AD 43. The Romans built roads, forts and towns. Coins can help historians learn about Roman emperors, trade and the messages rulers wanted people to remember.",sky:"#aabf9b"},
  {period:"VIKINGS",icon:"⛵",title:"The Vikings",caption:"Vikings raided, traded and settled in Britain.",narration:"Vikings travelled from Scandinavia in longships. They raided some places, traded goods and settled in Britain. They carved runes into stone and wood to record names, messages and memories.",sky:"#819eba"},
  {period:"MODERN BRITAIN",icon:"📷",title:"Britain then and now",caption:"New inventions changed travel, communication and daily life.",narration:"In modern Britain, inventions changed how people travel and communicate. The first powered flight happened in 1903. Old photographs are primary sources that can show how people and places have changed.",sky:"#c39176"},
  {period:"HISTORIAN'S TOOLKIT",icon:"🏺",title:"Clues from objects",caption:"Coins, runes and pottery can all tell us about the past.",narration:"Historians investigate objects for clues. A pottery shard can show when a pot was made and how people ate or traded. Coins can tell us about rulers and trade, while runes can preserve names and messages.",sky:"#c58e68"},
  {period:"HISTORIAN'S SKILLS",icon:"🔎",title:"How do we know?",caption:"Use evidence and compare sources to understand history.",narration:"A primary source is an object or record made at the time being studied, such as an old photograph. Historians compare evidence and different interpretations. They ask questions to find out what changed and what stayed the same.",sky:"#8da99e"},
  {period:"YOUR TURN",icon:"🧭",title:"You're a historian!",caption:"Look closely, ask questions and see what the evidence tells you.",narration:"You have travelled from the Stone Age to modern Britain. You learned about Romans, Vikings, historical objects and primary sources. Keep asking questions, look for evidence, and try the history quiz next.",sky:"#96a9c5"}
];

const videoStage = document.getElementById("videoStage");
const videoPlay = document.getElementById("videoPlay");
const videoPrevious = document.getElementById("videoPrevious");
const videoNext = document.getElementById("videoNext");
const videoSeek = document.getElementById("videoSeek");
const videoStatus = document.getElementById("videoStatus");
let videoIndex = 0;
let videoIsPlaying = false;
let videoTimer = null;
let videoPlaybackToken = 0;

function renderVideoChapter() {
  const chapter = videoChapters[videoIndex];
  document.getElementById("videoChapter").textContent = `CHAPTER ${videoIndex + 1} OF ${videoChapters.length} · ${chapter.period}`;
  document.getElementById("videoIcon").textContent = chapter.icon;
  document.getElementById("videoTitle").textContent = chapter.title;
  document.getElementById("videoCaption").textContent = chapter.caption;
  document.getElementById("videoSubtitle").textContent = chapter.narration;
  videoStage.style.background = `linear-gradient(180deg,${chapter.sky} 0%,#b5cedb 72%,#a7c293 72%)`;
  videoSeek.value = videoIndex;
  document.getElementById("videoProgress").textContent = `Chapter ${videoIndex + 1} of ${videoChapters.length}`;
  videoStage.classList.toggle("is-playing",videoIsPlaying);
  videoPlay.textContent = videoIsPlaying ? "⏸ Pause video" : videoIndex === videoChapters.length - 1 ? "↻ Replay video" : "▶ Play video";
  videoPlay.setAttribute("aria-pressed",String(videoIsPlaying));
  videoPrevious.disabled = videoIndex === 0;
  videoNext.disabled = videoIndex === videoChapters.length - 1;
}

function advanceVideo() {
  if (videoIndex === videoChapters.length - 1) {
    videoIsPlaying = false;
    videoStatus.textContent = "Recap complete! Press replay to watch again.";
    renderVideoChapter();
    return;
  }
  videoIndex += 1;
  renderVideoChapter();
  if (videoIsPlaying) playVideoChapter();
}

function playVideoChapter() {
  clearTimeout(videoTimer);
  const token = ++videoPlaybackToken;
  const chapter = videoChapters[videoIndex];
  videoIsPlaying = true;
  renderVideoChapter();

  if (!("speechSynthesis" in window)) {
    videoStatus.textContent = "Playing captions. Your browser does not support voice narration.";
    videoTimer = setTimeout(advanceVideo,9000);
    return;
  }

  window.speechSynthesis.cancel();
  const narration = new SpeechSynthesisUtterance(chapter.narration);
  narration.rate = 0.92;
  narration.onend = () => {
    if (token === videoPlaybackToken && videoIsPlaying) advanceVideo();
  };
  narration.onerror = () => {
    if (token !== videoPlaybackToken || !videoIsPlaying) return;
    videoStatus.textContent = "Voice narration is unavailable. The captions are still here.";
    videoTimer = setTimeout(advanceVideo,9000);
  };
  videoStatus.textContent = `Playing: ${chapter.title}`;
  window.speechSynthesis.speak(narration);
}

function pauseVideo() {
  videoIsPlaying = false;
  videoPlaybackToken += 1;
  clearTimeout(videoTimer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  videoStatus.textContent = "Video paused. Your place is saved.";
  renderVideoChapter();
}

videoPlay.addEventListener("click",() => {
  if (videoIsPlaying) {
    pauseVideo();
    return;
  }
  if (videoIndex === videoChapters.length - 1) videoIndex = 0;
  playVideoChapter();
});
videoPrevious.addEventListener("click",() => {
  if (videoIndex === 0) return;
  const wasPlaying = videoIsPlaying;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  videoPlaybackToken += 1;
  clearTimeout(videoTimer);
  videoIndex -= 1;
  videoStatus.textContent = wasPlaying ? "" : "Paused. Press play to continue.";
  if (wasPlaying) playVideoChapter();
  else renderVideoChapter();
});
videoNext.addEventListener("click",() => {
  if (videoIndex === videoChapters.length - 1) return;
  const wasPlaying = videoIsPlaying;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  videoPlaybackToken += 1;
  clearTimeout(videoTimer);
  videoIndex += 1;
  videoStatus.textContent = wasPlaying ? "" : "Paused. Press play to continue.";
  if (wasPlaying) playVideoChapter();
  else renderVideoChapter();
});
videoSeek.addEventListener("change",() => {
  const wasPlaying = videoIsPlaying;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  videoPlaybackToken += 1;
  clearTimeout(videoTimer);
  videoIndex = Number(videoSeek.value);
  videoStatus.textContent = wasPlaying ? "" : "Paused. Press play to continue.";
  if (wasPlaying) playVideoChapter();
  else renderVideoChapter();
});
renderVideoChapter();
if (!("speechSynthesis" in window)) {
  videoStatus.textContent = "Captions are ready. Voice narration is not supported in this browser.";
}

const questions = [
  {question:"When did the Romans first arrive in Britain?",answers:["AD 43","AD 793","8000 BC","1901"],correct:0,fact:"Correct! The Roman invasion began in AD 43."},
  {question:"What was the main job of many Stone Age people?",answers:["Factory worker","Hunter-gatherer","Train driver","Roman soldier"],correct:1,fact:"Correct! They hunted animals and gathered wild plants."},
  {question:"What name is given to Viking ships?",answers:["Galleons","Longships","Steamships","Barges"],correct:1,fact:"Correct! Viking longships were long, narrow and fast."},
  {question:"What did the Romans build to help them travel?",answers:["Airports","Motorways","Roads","Railways"],correct:2,fact:"Correct! Many Roman roads were built with strong layers."},
  {question:"What is a primary source?",answers:["A modern guess","An object or record from the time","A history poem","A made-up story"],correct:1,fact:"Correct! Primary sources are evidence created at the time."}
];

let currentQuestion = 0, score = 0, answered = false, finished = false;
const questionText=document.getElementById("questionText"), answersContainer=document.getElementById("answers"), feedback=document.getElementById("feedback");
const nextButton=document.getElementById("nextButton"), quizStep=document.getElementById("quizStep"), scoreText=document.getElementById("score"), progressFill=document.getElementById("progressFill");

function renderQuestion() {
  const item=questions[currentQuestion];
  answered=false; finished=false;
  questionText.textContent=item.question; feedback.textContent=""; nextButton.disabled=true;
  nextButton.textContent=currentQuestion===questions.length-1?"See my score":"Next question →";
  quizStep.textContent=`Question ${currentQuestion+1} of ${questions.length}`;
  progressFill.style.width=`${((currentQuestion+1)/questions.length)*100}%`;
  answersContainer.innerHTML="";
  item.answers.forEach((answer,index)=>{
    const button=document.createElement("button");
    button.className="answer"; button.type="button"; button.textContent=answer;
    button.addEventListener("click",()=>chooseAnswer(index,button));
    answersContainer.appendChild(button);
  });
}
function chooseAnswer(index,button) {
  if(answered) return;
  answered=true;
  const item=questions[currentQuestion];
  document.querySelectorAll(".answer").forEach((answer,answerIndex)=>{answer.disabled=true;if(answerIndex===item.correct)answer.classList.add("correct");});
  if(index===item.correct){score+=20;feedback.textContent=item.fact;}else{button.classList.add("wrong");feedback.textContent=`Not quite. The answer is ${item.answers[item.correct]} — keep learning!`;}
  scoreText.textContent=`${score} pts`; nextButton.disabled=false;
}
nextButton.addEventListener("click",()=>{
  if(finished){
    currentQuestion=0; score=0; scoreText.textContent="0 pts"; renderQuestion(); return;
  }
  if(currentQuestion<questions.length-1){currentQuestion+=1;renderQuestion();}else{
    finished=true;
    quizStep.textContent="Challenge complete!"; progressFill.style.width="100%";
    questionText.textContent=`You scored ${score} out of 100!`;
    answersContainer.innerHTML="";
    feedback.textContent=score>=80?"Fantastic historian work!":"Great effort — try the questions again!";
    nextButton.textContent="Play again";
  }
});
renderQuestion();