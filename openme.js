const poems = {
happy: [
"When you are happy, the world sings too<br>Every little moment shines with you.<br>Laughter spills like sunlight on the ground,<br>And in your joy, my heart is found.",
"I lose all fears when you laugh out loud,<br>wrong words, wrong tune, you outshine the crowd.<br>If love runs wild like a careless tide<br> I'll run beside you, nowhere to hide",
"When the day loosens its careful hold,<br>and time walks slower than it told,<br>rest here with a heart made true,<br>some quiet hours are meant for you."
],
close: [
"Some things stay near,<br>Even from far away.<br>Like the way you cross my mind<without trying,<br>and settle there<br>comfortably",
"If we were together, I'd nudge your hand<br>pretend I don't know where we will stand.<br>Even from here, just so you understand,<br>I choose you, quitely as planned",
"I don't need a perfect moment or cue,<br>or words dressed up to sound perfectly right.<br>I just like being the place you come to<br>when you want to feel held tonight."
],
low: [
"When you are low and the day feels long,<br>Lean on my name like a familiar song.<br>I'll sit with you till the dark runs through<br>You don't have to be strong, I've got you.",
"When you are low, let the world slow down,<br>I'll paint your smile where there was a frown.<br>Through every storm, I'll stay by your side,<br>A quiet light where your heart can hide",
"When you are low, I'll bring the sun,<br>Chase all your shadows till they are gone.<br>Hold my hand we'll face the gray,<br> Together we'll turn night into day.",
"When you are low, I'll be your song.<br>A little melody to make you strong.<br>Even in clouds, we'll find the blue,<br> Every dark moment, I'll share with you."
],
doubt: [
"There is beauty in the way you grow<br>in how you think, in how you stay.<br>You shine in ways you rarely show,<br>and thats what draws me every day.",
"You don't always see it,<br>but I do.<br>The way you hold yourself steady<br>that's what keeps pulling me to you.",
"You stop and think too much<br>I smile, 'coz that's so you.<br>You question, you weigh, you pause<br>and somehow still move ahead.<br>It's kinda impressive, honestly<br>And yes, I notice."
],
pursue: [
  "When you wanna know how I pursue you,<br>I chase your laughter in all that you do.<br>Through every glance, every smile, every day<br>I'll find thousand lil ways to stay.",
  "When you wanna know how I pursue you,<br>I turn the ordinary into something new.<br>In quiet whispers and lil signs too,<br>Every path I take leads me back to you.",
  "When you wanna know how I pursue you,<br>I follow the light whereever it leads you.<br>Through laughter, through dreams, through skies so blue,<br>Every step I take is a step to you."
]
};


const envelopes = document.querySelectorAll('.envelope');
 document.getElementById("next").addEventListener("click", function () {
    window.open("valentine.html");
  });

envelopes.forEach(env => {
env.addEventListener('click', () => {
envelopes.forEach(e => e !== env && e.classList.remove('open'));


env.classList.toggle('open');

const type = env.dataset.type;
const content = env.querySelector('.content');
const arr = poems[type];
content.innerHTML = arr[Math.floor(Math.random() * arr.length)];
});
});