import { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Flame, RotateCcw, Trophy } from 'lucide-react';
import { fetchQuiz, submitQuiz } from '../api/api';

export default function QuizScreen({ onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizDone, setQuizDone] = useState(false);
  const [score, setScore] = useState(null);
  const [streak, setStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState(null);

  useEffect(() => {
    loadQuiz();
  }, []);

  async function loadQuiz() {
    try {
      setLoading(true);
      const data = await fetchQuiz();
      setQuestions(data);
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setAnswers([]);
      setQuizDone(false);
      setScore(null);
      setStreak(0);
      setShowResult(false);
      setCorrectAnswer(null);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  function selectAnswer(option) {
    if (showResult) return;
    setSelectedAnswer(option);
  }

  async function handleNext() {
    if (!selectedAnswer) return;

    const newAnswers = [...answers, {
      question_id: questions[currentIndex].id,
      selected_answer: selectedAnswer
    }];
    setAnswers(newAnswers);

    if (currentIndex + 1 >= questions.length) {
      // Submit quiz
      try {
        const result = await submitQuiz(newAnswers);
        setScore(result);
        setQuizDone(true);
      } catch (err) {
        console.error('Error submitting quiz:', err);
      }
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setCorrectAnswer(null);
    }
  }

  const optionLabels = ['A', 'B', 'C', 'D'];
  const optionKeys = ['option_a', 'option_b', 'option_c', 'option_d'];

  if (loading) {
    return (
      <div className="px-5 pt-14 pb-24 animate-fade-in">
        <div className="skeleton h-8 w-40 mb-6" />
        <div className="skeleton h-3 w-full rounded-full mb-6" />
        <div className="skeleton h-[260px] w-full rounded-2xl mb-6" />
        <div className="flex flex-col gap-3">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-14 w-full rounded-full" />)}
        </div>
      </div>
    );
  }

  // Score Screen
  if (quizDone && score) {
    const percentage = score.score;
    const emoji = percentage >= 80 ? '🎉' : percentage >= 50 ? '👏' : '💪';
    const message = percentage >= 80 
      ? 'Luar biasa! Kamu pakar kuliner Depok!' 
      : percentage >= 50 
        ? 'Bagus! Terus belajar tentang kuliner Depok!'
        : 'Jangan menyerah! Coba lagi ya!';

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 pb-24 animate-fade-in-up">
        <div className="text-center">
          <div className="text-7xl mb-6">{emoji}</div>
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/40">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{score.correct}</div>
              <div className="text-xs text-white/70">dari {score.total}</div>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Skor Kamu: {percentage}%</h2>
          <p className="text-text-secondary text-sm mb-8">{message}</p>
          
          <div className="flex items-center justify-center gap-2 bg-dark-card rounded-2xl p-4 mb-8">
            <Trophy size={20} className="text-amber-400" />
            <span className="text-text-primary font-medium">
              {score.correct} jawaban benar, {score.total - score.correct} salah
            </span>
          </div>

          <button
            id="retry-quiz-button"
            onClick={loadQuiz}
            className="flex items-center gap-2 mx-auto bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 cursor-pointer"
          >
            <RotateCcw size={18} />
            <span>Coba Lagi</span>
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  if (!question) return null;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen pb-28 animate-fade-in">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 glass-effect px-5 py-4">
        <div className="flex items-center justify-between">
          <button
            id="quiz-back-button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center text-text-secondary hover:text-primary hover:bg-dark-card-light transition-all cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-gradient-orange">Kuis Kuliner</h1>
          <div className="flex items-center gap-1 bg-dark-card rounded-xl px-3 py-2">
            <Flame size={16} className="text-orange-500" />
            <span className="text-sm font-bold text-text-primary">{streak}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <p className="text-xs text-text-secondary mb-2">
            Soal {currentIndex + 1} dari {questions.length}
          </p>
          <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Question Card */}
        <div className="bg-dark-card rounded-2xl overflow-hidden mb-6 animate-fade-in-up" key={currentIndex}>
          <div className="h-[180px] overflow-hidden">
            <img
              src={question.image_url}
              alt="Quiz"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <h2 className="text-base font-bold text-text-primary leading-relaxed">
              {question.question_text}
            </h2>
          </div>
        </div>

        {/* Answer Options */}
        <div className="flex flex-col gap-3 stagger-children">
          {optionKeys.map((key, idx) => {
            const label = optionLabels[idx];
            const text = question[key];
            const isSelected = selectedAnswer === label;

            return (
              <button
                key={label}
                id={`quiz-option-${label}`}
                onClick={() => selectAnswer(label)}
                className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border
                  ${isSelected
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30'
                    : 'bg-dark-card border-border text-text-secondary hover:border-primary/40 hover:text-text-primary'
                  }`}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <span className="text-sm font-medium">
                  {label}. {text}
                </span>
                {isSelected && (
                  <CheckCircle2 size={20} className="flex-shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] p-4 glass-effect border-t border-border">
        <button
          id="quiz-next-button"
          onClick={handleNext}
          disabled={!selectedAnswer}
          className={`w-full py-4 rounded-full font-bold text-base transition-all duration-300 cursor-pointer
            ${selectedAnswer
              ? 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/30'
              : 'bg-dark-card text-text-muted border border-border cursor-not-allowed'
            }`}
        >
          {currentIndex + 1 >= questions.length ? 'Lihat Hasil' : 'Selanjutnya'}
        </button>
      </div>
    </div>
  );
}
