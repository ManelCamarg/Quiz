document.addEventListener('DOMContentLoaded', () => {
    const quizData = [
        { question: "1. Qual das palavras abaixo é um substantivo comum?", options: { a: "Maria", b: "Cachorro", c: "Brasil", d: "Sol" }, correct: "b" },
        { question: "2. Qual das alternativas apresenta apenas substantivos próprios?", options: { a: "João, Recife, América", b: "Gato, Cidade, Escola", c: "Carro, Casa, Flor", d: "Água, Ar, Céu" }, correct: "a" },
        { question: "3. Qual das palavras abaixo é um substantivo abstrato?", options: { a: "Mesa", b: "Amor", c: "Caderno", d: "Janela" }, correct: "b" },
        { question: "4. Qual das opções traz um substantivo coletivo?", options: { a: "Cardume", b: "Caneta", c: "Criança", d: "Escola" }, correct: "a" },
        { question: "5. Em “As flores coloriram o jardim”, qual é o substantivo?", options: { a: "As", b: "Coloriram", c: "Flores", d: "O" }, correct: "c" },
        { question: "6. Qual das palavras abaixo é um substantivo primitivo?", options: { a: "Pedreiro", b: "Pedra", c: "Pedregulho", d: "Pedreira" }, correct: "b" },
        { question: "7. Em “O menino está feliz”, quantos substantivos existem?", options: { a: "1", b: "2", c: "3", d: "Nenhuma." }, correct: "a" },
        { question: "8. Qual das alternativas apresenta apenas substantivos concretos?", options: { a: "Cão, mesa, flor", b: "Alegria, amizade, saudade", c: "Tristeza, paz, inveja", d: "Força, coragem, bondade" }, correct: "a" }
    ];

    let currentQuestionIndex = 0;
    let score = { correct: 0, incorrect: 0, unanswered: 0 };
    let timer;
    let timeLeft = 30;

    // ADICIONADO: Selecionando os novos elementos
    const startScreen = document.getElementById('start-screen');
    const startBtn = document.getElementById('start-btn');
    
    const quizContainer = document.getElementById('quiz-container');
    const resultsContainer = document.getElementById('results-container');
    const quizBody = document.getElementById('quiz-body');
    const questionCounter = document.getElementById('question-counter');
    const timerDisplay = document.getElementById('timer');
    const restartBtn = document.getElementById('restart-btn');

    function startQuiz() {
        currentQuestionIndex = 0;
        score = { correct: 0, incorrect: 0, unanswered: 0 };
        resultsContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden'); // Mostra o container do quiz
        displayQuestion();
    }

    function displayQuestion() {
        if (currentQuestionIndex >= quizData.length) {
            showFinalResults();
            return;
        }

        const currentQuestion = quizData[currentQuestionIndex];
        quizBody.innerHTML = ''; 

        const questionText = document.createElement('p');
        questionText.className = 'question-text';
        questionText.textContent = currentQuestion.question;

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        for (const key in currentQuestion.options) {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'option';
            input.value = key;
            
            label.appendChild(input);
            label.appendChild(document.createTextNode(` ${key.toUpperCase()}) ${currentQuestion.options[key]}`));
            optionsContainer.appendChild(label);
        }

        quizBody.appendChild(questionText);
        quizBody.appendChild(optionsContainer);
        
        optionsContainer.addEventListener('click', handleOptionClick);
        
        questionCounter.textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizData.length}`;
        startTimer();
    }

    function handleOptionClick(event) {
        const selectedLabel = event.target.closest('label');
        if (!selectedLabel) return; 

        const optionsContainer = selectedLabel.parentElement;
        if (optionsContainer.classList.contains('disabled')) return;

        const selectedKey = selectedLabel.querySelector('input').value;
        selectAnswer(selectedLabel, selectedKey, optionsContainer);
    }


    function startTimer() {
        timeLeft = 30;
        timerDisplay.textContent = timeLeft;
        timerDisplay.classList.remove('timed-out');
        clearInterval(timer);

        timer = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                handleTimeUp();
            }
        }, 1000);
    }

    function selectAnswer(selectedLabel, selectedKey, optionsContainer) {
        clearInterval(timer);
        optionsContainer.classList.add('disabled'); 

        const correctKey = quizData[currentQuestionIndex].correct;

        if (selectedKey === correctKey) {
            score.correct++;
            selectedLabel.classList.add('correct');
        } else {
            score.incorrect++;
            selectedLabel.classList.add('incorrect');
            const correctLabel = optionsContainer.querySelector(`input[value=${correctKey}]`).parentElement;
            correctLabel.classList.add('correct');
        }

        moveToNextQuestion();
    }

    function handleTimeUp() {
        score.unanswered++;
        timerDisplay.classList.add('timed-out');
        
        const optionsContainer = quizBody.querySelector('.options-container');
        optionsContainer.classList.add('disabled');

        const correctKey = quizData[currentQuestionIndex].correct;
        const correctLabel = optionsContainer.querySelector(`input[value=${correctKey}]`).parentElement;
        correctLabel.classList.add('correct');

        moveToNextQuestion();
    }

    function moveToNextQuestion() {
        quizBody.classList.add('fading-out');
        setTimeout(() => {
            currentQuestionIndex++;
            quizBody.classList.remove('fading-out');
            displayQuestion();
        }, 2000); 
    }

    function showFinalResults() {
        quizContainer.classList.add('hidden');
        resultsContainer.classList.remove('hidden');

        document.getElementById('correct-answers').textContent = score.correct;
        document.getElementById('incorrect-answers').textContent = score.incorrect;
        document.getElementById('unanswered-questions').textContent = score.unanswered;
    }

    // --- LÓGICA DE NAVEGAÇÃO ---

    // ADICIONADO: Ouve o clique no botão de INICIAR
    startBtn.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        startQuiz();
    });

    // O botão de reiniciar chama a mesma função startQuiz
    restartBtn.addEventListener('click', startQuiz);
    
    // REMOVIDO: O quiz não inicia mais automaticamente
    // startQuiz(); 
});