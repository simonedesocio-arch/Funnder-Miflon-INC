window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script14 = function()
{
  // LOGO ANIMATION
const logo = object('6SzoG8vm0Cr');
logo.style.scale = '0 0';
addToTimeline(
  logo.animate([
    { scale: '0 0' },
    { scale: '1.1 1.1', offset: 0.8 },
    { scale: '1 1' }
  ], { duration: 1200, fill: 'forwards', easing: 'ease-out', delay: 0 })
);

// GREY RECTANGLE ANIMATION
const greyRectangle = object('5knCzWQVmri');
greyRectangle.style.translate = '-300px 0';
addToTimeline(
  greyRectangle.animate([
    { translate: '-300px 0' },
    { translate: '0 0' }
  ], { duration: 900, fill: 'forwards', easing: 'ease-out', delay: 200 })
);

// HEADLINE TEXT ANIMATION
const headlineText = object('69MDJAtKJ78');
headlineText.style.opacity = 0;
headlineText.style.translate = '0 15px';
addToTimeline(
  headlineText.animate([
    { opacity: 0, translate: '0 15px' },
    { opacity: 1, translate: '0 0' }
  ], { duration: 900, fill: 'forwards', easing: 'ease-out', delay: 400 })
);

// LINE ANIMATION
const line = object('5YosXDbRdyD');
line.style.scale = '0 1';
addToTimeline(
  line.animate([
    { scale: '0 1' },
    { scale: '1 1' }
  ], { duration: 750, fill: 'forwards', easing: 'ease-in-out', delay: 600 })
);

// SUBTEXT ANIMATION
const subtext = object('5axrV9ZmqFG');
subtext.style.opacity = 0;
subtext.style.translate = '0 15px';
addToTimeline(
  subtext.animate([
    { opacity: 0, translate: '0 15px' },
    { opacity: 1, translate: '0 0' }
  ], { duration: 900, fill: 'forwards', easing: 'ease-out', delay: 800 })
);

// CLOCK GROUP ANIMATION
const clockGroup = object('63LWIJm2sb9');
clockGroup.style.opacity = 0;
clockGroup.style.rotate = '20deg';
addToTimeline(
  clockGroup.animate([
    { opacity: 0, rotate: '20deg' },
    { opacity: 1, rotate: '0deg' }
  ], { duration: 850, fill: 'forwards', easing: 'ease-out', delay: 1000 })
);

// START BUTTON ANIMATION
const startButton = object('6DptShB4Ocm');
startButton.style.opacity = 0;
startButton.style.scale = '0.9 0.9';
addToTimeline(
  startButton.animate([
    { opacity: 0, scale: '0.9 0.9' },
    { opacity: 1, scale: '1 1' }
  ], { duration: 600, fill: 'forwards', easing: 'ease-out', delay: 1200 })
);
}

window.Script15 = function()
{
  // VIDEO ANIMATION
const video = object('5l4OmQOqoBa');
video.style.opacity = 0;
addToTimeline(
  video.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], { duration: 1000, fill: 'forwards', easing: 'ease-out', delay: 0 })
);
}

};
