const num1El = document.getElementById('num1');
const num2El = document.getElementById('num2');
const optionsContainer = document.getElementById('options');
const messageEl = document.getElementById('message');
const mascotEl = document.getElementById('mascot');
const scoreEl = document.getElementById('score');
const comboEl = document.getElementById('combo');
const answerBox = document.getElementById('answer-box');

let currentAnswer = 0;
let score = 0;
let combo = 0;
let isAnimating = false;

const mascots = ['🐯', '🐶', '🐰', '🐻', '😸', '🐼', '🦊', '🐷'];
const praises = ['최고야!', '대단해!', '천재인가봐!', '우와~ 멋져!', '참 잘했어요!', '퍼펙트!', '짱짱!'];
const encourages = ['아깝다!', '다시 해볼까?', '할 수 있어!', '화이팅!', '괜찮아!'];

function generateQuestion() {
    isAnimating = false;
    answerBox.textContent = '?';
    answerBox.style.background = 'white';
    answerBox.style.color = '#0984e3';

    // 2 ~ 9단
    const num1 = Math.floor(Math.random() * 8) + 2;
    const num2 = Math.floor(Math.random() * 9) + 1;
    currentAnswer = num1 * num2;

    num1El.textContent = num1;
    num2El.textContent = num2;

    generateOptions(currentAnswer, num1);
}

function generateOptions(correct, base) {
    optionsContainer.innerHTML = '';
    
    // 오답 생성 로직: 같은 단의 다른 답이나 비슷한 값
    let options = new Set();
    options.add(correct);

    while (options.size < 4) {
        let wrongBase = base;
        let wrongMultiplier = Math.floor(Math.random() * 9) + 1;
        
        // 가끔 전혀 다른 숫자를 넣기
        if (Math.random() > 0.7) {
            wrongBase = Math.floor(Math.random() * 8) + 2;
        }

        let wrongAnswer = wrongBase * wrongMultiplier;
        
        // 정답과 같지 않고, 이미 추가된 오답이 아니며, 너무 크지 않은 범위
        if (wrongAnswer !== correct && wrongAnswer > 0) {
            options.add(wrongAnswer);
        }
    }

    // 배열로 변환 후 섞기
    options = Array.from(options).sort(() => Math.random() - 0.5);

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected, btn) {
    if (isAnimating) return;
    
    // 버튼 외 다른 요소의 클릭을 막기위함
    isAnimating = true;

    if (selected === currentAnswer) {
        // 정답!
        answerBox.textContent = selected;
        btn.classList.add('correct');
        score += 10 + (combo * 2); // 콤보 보너스
        combo++;
        
        scoreEl.textContent = score;
        comboEl.textContent = combo;
        answerBox.style.background = '#00b894';
        answerBox.style.color = 'white';
        
        // 랜덤 칭찬과 마스코트
        messageEl.textContent = praises[Math.floor(Math.random() * praises.length)];
        messageEl.style.color = '#00b894';
        messageEl.style.borderColor = '#00b894';
        mascotEl.textContent = mascots[Math.floor(Math.random() * mascots.length)];
        
        createEffects(btn);

        if (combo % 5 === 0 && combo > 0) {
            messageEl.textContent = `${combo}콤보! 불타오르네!🔥`;
            triggerConfetti();
        }

        setTimeout(() => {
            generateQuestion();
        }, 1200);

    } else {
        // 오답!
        btn.classList.add('wrong');
        combo = 0;
        comboEl.textContent = combo;
        
        answerBox.textContent = '❌';
        answerBox.style.background = '#ff7675';
        answerBox.style.color = 'white';

        messageEl.textContent = encourages[Math.floor(Math.random() * encourages.length)];
        messageEl.style.color = '#d63031';
        messageEl.style.borderColor = '#ff7675';
        mascotEl.textContent = '😿';

        setTimeout(() => {
            isAnimating = false;
            answerBox.textContent = '?';
            answerBox.style.background = 'white';
            answerBox.style.color = '#0984e3';
            btn.classList.remove('wrong');
            mascotEl.textContent = mascots[0]; // 원래 마스코트로
            messageEl.textContent = '다시 골라봐!';
            messageEl.style.color = '#e84393';
            messageEl.style.borderColor = '#ff9a9e';
        }, 1000);
    }
}

function createEffects(element) {
    const rect = element.getBoundingClientRect();
    const effect = document.createElement('div');
    effect.className = 'effect';
    effect.textContent = '✨';
    
    // 버튼 중앙 근처
    const x = rect.left + rect.width / 2 - 20;
    const y = rect.top + rect.height / 2 - 20;
    
    effect.style.left = `${x}px`;
    effect.style.top = `${y}px`;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 1000);
}

function triggerConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const colors = ['#ff7675', '#74b9ff', '#55efc4', '#fdcb6e', '#a29bfe'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.top = `-20px`;
        
        // 무작위 모양
        if (Math.random() > 0.5) confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        requestAnimationFrame(() => {
            confetti.style.transition = `all ${Math.random() * 1.5 + 1}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
            confetti.style.transform = `translate3d(${Math.random()*200 - 100}px, 100vh, 0) rotate(${Math.random()*360}deg)`;
            confetti.style.opacity = '0';
        });
        
        setTimeout(() => {
            confetti.remove();
        }, 2500);
    }
}

// 초기 문제 생성
generateQuestion();
