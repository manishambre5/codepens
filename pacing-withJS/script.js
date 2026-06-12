const stage = document.getElementById('stage');
const stepCount = 12;
const duration = 4800;
const pauseTime = 1000;
const totalDuration = duration * 2 + pauseTime * 2;

function makeStep(x, yOffset, rotation, delay) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.cssText = `position:absolute; width:36px; height:36px; opacity:0; left:${x - 18}px; top:calc(50% + ${yOffset}px - 18px); transform:${rotation}; animation:footfall ${totalDuration}ms ease-in-out infinite; animation-delay:${delay}ms;`;
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#footprint');
  svg.appendChild(use);
  return svg;
}

function render() {
  stage.innerHTML = '';
  const W = stage.offsetWidth || 600;
  const margin = 40;
  const usable = W - margin * 2;
  const gap = usable / (stepCount - 1);

  for (let i = 0; i < stepCount; i++) {
    const isRight = i % 2 === 0;
    const x = margin + i * gap;

    // left to right
    const ltrRotation = isRight ? 'rotate(90deg) scaleX(-1)' : 'rotate(90deg)';
    const ltrDelay = (i / stepCount) * duration;
    stage.appendChild(makeStep(x, isRight ? -14 : 14, ltrRotation, ltrDelay));

    // right to left
    const rtlX = margin + (stepCount - 1 - i) * gap;
    const rtlRotation = isRight ? 'rotate(-90deg)' : 'rotate(-90deg) scaleX(-1)';
    const rtlDelay = (duration + pauseTime) + (i / stepCount) * duration;
    stage.appendChild(makeStep(rtlX, isRight ? -14 : 14, rtlRotation, rtlDelay));
  }
}

render();
window.addEventListener('resize', render);