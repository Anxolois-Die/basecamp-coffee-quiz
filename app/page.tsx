"use client";

import { useState } from "react";

type Personality = "aventurero" | "dulce" | "snob" | "capricho";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface Result {
  title: string;
  coffee: string;
  tagline: string;
  description: string;
  color: string;
  emoji: string;
}

const questions: Question[] = [
  {
    question: "Si fueras un personaje como MacGyver, serías...",
    answers: [
      { text: "El que improvisa soluciones imposibles con lo que tiene", icon: "⚡", personality: "aventurero" },
      { text: "El que siempre lleva algo dulce en el bolsillo por si acaso", icon: "🍰", personality: "dulce" },
      { text: "El que analiza cada pieza antes de actuar", icon: "📚", personality: "snob" },
      { text: "El que se toma un descanso para disfrutar antes de salvar el día", icon: "🍫", personality: "capricho" },
    ],
  },
  {
    question: "Tu plan perfecto en la montaña es...",
    answers: [
      { text: "Escalar la cumbre más difícil al amanecer", icon: "🔥", personality: "aventurero" },
      { text: "Un picnic junto al río con vistas preciosas", icon: "🌸", personality: "dulce" },
      { text: "Encontrar esa ruta secreta que nadie conoce", icon: "🎬", personality: "snob" },
      { text: "Cabaña con chimenea, chocolate caliente y manta", icon: "🍿", personality: "capricho" },
    ],
  },
  {
    question: "En un restaurante nuevo, tú...",
    answers: [
      { text: "Pides lo más raro del menú", icon: "🌶️", personality: "aventurero" },
      { text: "Vas directo a los postres", icon: "🧁", personality: "dulce" },
      { text: "Preguntas al sommelier por la recomendación", icon: "🍷", personality: "snob" },
      { text: "Pides entrante, plato fuerte Y postre", icon: "🎂", personality: "capricho" },
    ],
  },
  {
    question: "Tu sueño hecho realidad sería...",
    answers: [
      { text: "Recorrer el mundo sin billete de vuelta", icon: "🦸", personality: "aventurero" },
      { text: "Vivir rodeado de las personas que más quieres", icon: "💫", personality: "dulce" },
      { text: "Dominar un arte u oficio hasta la perfección", icon: "🧠", personality: "snob" },
      { text: "Un día infinito donde no existe la prisa", icon: "⏰", personality: "capricho" },
    ],
  },
  {
    question: "La frase que más te define es...",
    answers: [
      { text: "\"La vida es una aventura o no es nada\"", icon: "🚀", personality: "aventurero" },
      { text: "\"Las mejores cosas de la vida son dulces\"", icon: "💛", personality: "dulce" },
      { text: "\"La calidad sobre la cantidad, siempre\"", icon: "🎯", personality: "snob" },
      { text: "\"Te mereces darte un capricho\"", icon: "✨", personality: "capricho" },
    ],
  },
];

const results: Record<Personality, Result> = {
  aventurero: {
    title: "Aventurero Audaz",
    coffee: "Double Espresso",
    tagline: "Vives para la intensidad",
    description: "Eres de los que no necesitan azúcar ni adornos. Tu café, como tu vida, es puro, intenso y sin filtros. Cada mañana es una nueva expedición y tu Double Espresso es el combustible que te lanza al mundo.",
    color: "#764ba2",
    emoji: "⚡",
  },
  dulce: {
    title: "Dulce Entusiasta",
    coffee: "Caramel Latte",
    tagline: "La vida es corta para lo amargo",
    description: "Para ti, el café es un abrazo en forma de taza. Te encanta disfrutar de los pequeños placeres y compartirlos con los demás. Tu Caramel Latte es la prueba de que las cosas buenas de la vida pueden ser dulces.",
    color: "#e8956d",
    emoji: "🍰",
  },
  snob: {
    title: "Snob Artesano",
    coffee: "Pour-Over, Single Origin",
    tagline: "Sabes lo que te gusta",
    description: "Tú no bebes café, lo aprecias. Conoces la diferencia entre un Ethiopian Yirgacheffe y un Colombian Supremo. Tu Pour-Over de origen único es una ceremonia, no una bebida. Y así te gusta.",
    color: "#2d5a27",
    emoji: "📚",
  },
  capricho: {
    title: "Capricho Indulgente",
    coffee: "Mocha con Whip",
    tagline: "El café es postre",
    description: "¿Por qué elegir entre café y postre cuando puedes tener los dos? Tu filosofía es clara: la vida está para disfrutarla. Tu Mocha con Whip es una celebración diaria que te recuerda que te lo mereces.",
    color: "#8b4513",
    emoji: "🍫",
  },
};

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(-1);
  const [scores, setScores] = useState<Record<Personality, number>>({
    aventurero: 0,
    dulce: 0,
    snob: 0,
    capricho: 0,
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleStart = () => setCurrentQuestion(0);

  const handleAnswer = (personality: Personality, answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setTimeout(() => {
      setScores((prev) => ({ ...prev, [personality]: prev[personality] + 1 }));
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        setShowResult(true);
      }
      setSelectedAnswer(null);
    }, 300);
  };

  const getResult = (): Result => {
    const maxScore = Math.max(...Object.values(scores));
    const winner = (Object.keys(scores) as Personality[]).find(
      (key) => scores[key] === maxScore
    )!;
    return results[winner];
  };

  const handleRestart = () => {
    setCurrentQuestion(-1);
    setScores({ aventurero: 0, dulce: 0, snob: 0, capricho: 0 });
    setSelectedAnswer(null);
    setShowResult(false);
  };

  // Start screen
  if (currentQuestion === -1) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="bg-white rounded-3xl p-12 max-w-lg w-full shadow-2xl text-center">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#764ba2" }}>
            Descubre Tu Personalidad Cafetera
          </h1>
          <p className="text-gray-400 text-sm tracking-widest uppercase mb-8">Basecamp Coffee</p>
          <p className="text-gray-600 mb-8 text-lg">
            Responde 5 preguntas divertidas y descubre qué café va contigo.
          </p>
          <button
            onClick={handleStart}
            className="text-white font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
          >
            ¡Empezar!
          </button>
        </div>
      </div>
    );
  }

  // Result screen
  if (showResult) {
    const result = getResult();
    return (
      <div className="min-h-screen flex items-center justify-center p-5" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="bg-white rounded-3xl p-12 max-w-lg w-full shadow-2xl text-center">
          <div className="text-7xl mb-4">{result.emoji}</div>
          <p className="text-gray-400 text-sm tracking-widest uppercase mb-2">Tu personalidad cafetera es...</p>
          <h1 className="text-3xl font-bold mb-2" style={{ color: result.color }}>
            {result.title}
          </h1>
          <p className="text-lg font-semibold mb-4" style={{ color: result.color }}>
            &ldquo;{result.tagline}&rdquo;
          </p>
          <div className="rounded-2xl p-6 mb-6" style={{ background: `${result.color}15` }}>
            <p className="text-gray-600 text-base leading-relaxed">{result.description}</p>
          </div>
          <div className="rounded-2xl p-4 mb-8" style={{ background: result.color, color: "white" }}>
            <p className="text-sm uppercase tracking-wider mb-1">Tu café recomendado</p>
            <p className="text-2xl font-bold">{result.coffee}</p>
          </div>
          <button
            onClick={handleRestart}
            className="font-bold py-3 px-8 rounded-2xl text-base transition-all duration-200 hover:scale-105 cursor-pointer border-2"
            style={{ borderColor: result.color, color: result.color }}
          >
            Volver a intentarlo
          </button>
        </div>
      </div>
    );
  }

  // Question screen
  const question = questions[currentQuestion];
  return (
    <div className="min-h-screen flex items-center justify-center p-5" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <div className="bg-white rounded-3xl p-12 max-w-xl w-full shadow-2xl">
        <h1 className="text-center text-2xl font-bold mb-1" style={{ color: "#764ba2" }}>
          Descubre Tu Personalidad Cafetera
        </h1>
        <p className="text-center text-gray-400 text-xs tracking-widest uppercase mb-8">Basecamp Coffee</p>
        <p className="text-xl font-bold text-gray-800 mb-6 text-center">{question.question}</p>
        <div className="flex flex-col gap-3">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(answer.personality, index)}
              className="text-left rounded-2xl p-4 text-base font-semibold transition-all duration-200 cursor-pointer border-2"
              style={
                selectedAnswer === index
                  ? { background: "#764ba2", borderColor: "#764ba2", color: "white", transform: "scale(1.02)" }
                  : { background: "#f8f4ff", borderColor: "#e8dcf8", color: "#555" }
              }
              onMouseEnter={(e) => {
                if (selectedAnswer !== index) {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(118,75,162,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedAnswer !== index) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }
              }}
            >
              <span className="mr-3 text-xl">{answer.icon}</span>
              {answer.text}
            </button>
          ))}
        </div>
        <div className="flex gap-2 justify-center mt-8">
          {questions.map((_, index) => (
            <div
              key={index}
              className="h-3 rounded-full transition-all duration-300"
              style={{
                width: index === currentQuestion ? "24px" : "12px",
                background: index <= currentQuestion ? "#764ba2" : "#e8dcf8",
              }}
            />
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm mt-3">
          Pregunta {currentQuestion + 1} de {questions.length}
        </p>
      </div>
    </div>
  );
}
