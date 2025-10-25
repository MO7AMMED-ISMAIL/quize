"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, ChevronLeft, ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  difficulty: "easy" | "medium" | "hard"
}

export default function QuizInterface({ language }: { language: string }) {
  const router = useRouter()
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([])
  const [timeRemaining, setTimeRemaining] = useState(40 * 60) // 40 minutes in seconds
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  useEffect(() => {
    // Load questions from JSON
    fetch(`/data/${language}.json`)
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.questions)
        setSelectedAnswers(new Array(data.questions.length).fill(null))
      })
      .catch(() => {
        // Fallback if file doesn't exist
        router.push("/")
      })
  }, [language, router])

  useEffect(() => {
    if (!quizStarted || quizCompleted) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmitQuiz()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quizStarted, quizCompleted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleSubmitQuiz = () => {
    setQuizCompleted(true)
    const score = selectedAnswers.reduce((acc, answer, index) => {
      if (answer === questions[index]?.correctAnswer) return acc + 1
      return acc
    }, 0)
    router.push(`/results?score=${score}&total=${questions.length}&language=${language}`)
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    )
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8">
          <h1 className="text-3xl font-bold mb-4 text-center capitalize">{language} Programming Quiz</h1>
          <div className="space-y-4 mb-8">
            <p className="text-center text-muted-foreground">
              You are about to start a quiz with {questions.length} questions.
            </p>
            <div className="bg-secondary p-4 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Questions:</span>
                <span className="font-semibold">{questions.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Time Limit:</span>
                <span className="font-semibold">40 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Difficulty:</span>
                <span className="font-semibold">Mixed</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => router.push("/")} className="flex-1">
              Back
            </Button>
            <Button onClick={() => setQuizStarted(true)} className="flex-1">
              Start Quiz
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen p-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold capitalize">{language} Quiz</h1>
            <p className="text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg border">
            <Clock className="w-5 h-5 text-primary" />
            <span className="font-mono text-lg font-semibold">{formatTime(timeRemaining)}</span>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progress} className="mb-6" />

        {/* Question Card */}
        <Card className="p-6 mb-6">
          <div className="mb-4">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                currentQ.difficulty === "easy"
                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                  : currentQ.difficulty === "medium"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                    : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
              }`}
            >
              {currentQ.difficulty.charAt(0).toUpperCase() + currentQ.difficulty.slice(1)}
            </span>
          </div>
          <h2 className="text-xl font-semibold mb-6 leading-relaxed">{currentQ.question}</h2>
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedAnswers[currentQuestion] === index
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50 hover:bg-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswers[currentQuestion] === index ? "border-primary bg-primary" : "border-border"
                    }`}
                  >
                    {selectedAnswers[currentQuestion] === index && (
                      <div className="w-3 h-3 bg-primary-foreground rounded-full"></div>
                    )}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex gap-2 flex-wrap justify-center">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                  index === currentQuestion
                    ? "bg-primary text-primary-foreground"
                    : selectedAnswers[index] !== null
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === questions.length - 1 ? (
            <Button onClick={handleSubmitQuiz}>Submit Quiz</Button>
          ) : (
            <Button onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
