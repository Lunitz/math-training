
export class App {
    factorA = 0;
    factorB = 0;
    product = 0;
    max = 10;
    results = [];
    count = 0;
    score = 0;
    seconds = 0.0;

    constructor() {
        this.challengeOutputEl = document.getElementById('challenge_output');
        this.challengeAnswerEl = document.getElementById('challenge_answer');
        this.challengeAnswerEl.addEventListener('keydown', (e) => { this.onKeyDown(e) });
        this.boomButton = document.getElementById('boom_button');
        this.boomButton.addEventListener('click', () => { this.boom() });
        this.scoreCardEl = document.getElementById('score_card');
        this.timeDisplayEl = document.getElementById('time_display');
        this.randomizeFactors();
        this.updateScoreCard();
        this.readyForInput();
        this.tick();
    }

    tick() {
        this.updateTimeDisplay();
        this.seconds += 0.1;
        setTimeout(() => { this.tick() }, 100);
    }

    randomizeFactors() {
        this.factorA = Math.floor(Math.random() * this.max);
        this.factorB = Math.floor(Math.random() * this.max);
        this.product = this.factorA * this.factorB;
        this.challengeOutputEl.innerHTML = this.factorA + ' x ' + this.factorB;
    }

    readyForInput() {
        this.challengeAnswerEl.focus();
        this.challengeAnswerEl.select();
    }

    boom() {
        this.count ++;
        if(this.correct()) {
            this.score += 10;
            this.randomizeFactors();
        }
        this.updateScoreCard();
        this.readyForInput();
    }

    onKeyDown(e) {
        if(e.key === 'Enter') {
            this.boom();
        }
    }

    correct() {
        const answer = this.challengeAnswerEl.value;
        const isCorrect = answer === '' + this.product;
        this.logResult(answer, isCorrect);
        return isCorrect;
    }

    logResult(answer, isCorrect) {
        this.results.push({
            factorA: this.factorA,
            factorB: this.factorB,
            product: this.product,
            answer: answer,
            isCorrect: isCorrect
        });
    }

    updateScoreCard() {
        let html = '';
        html += 'Points: ' + this.score + ', ';
        html += 'Count: ' + this.count;
        this.scoreCardEl.innerHTML = html;
    }

    updateTimeDisplay() {
        this.timeDisplayEl.innerHTML = 'Time: ' + this.seconds.toFixed(0);
    }
}

document.addEventListener('DOMContentLoaded', () => { new App() });
