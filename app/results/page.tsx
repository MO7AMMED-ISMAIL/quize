"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Home, RotateCcw } from "lucide-react"
import { Suspense } from "react"

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const score = Number.parseInt(searchParams.get("score") || "0")
  const total = Number.parseInt(searchParams.get("total") || "40")
  const language = searchParams.get("language") || "programming"

  const percentage = Math.round((score / total) * 100)

  const getGrade = () => {
    if (percentage >= 90) return { grade: "A+", message: "Outstanding!", color: "text-green-600 dark:text-green-400" }
    if (percentage >= 80) return { grade: "A", message: "Excellent!", color: "text-green-600 dark:text-green-400" }
    if (percentage >= 70) return { grade: "B", message: "Good Job!", color: "text-blue-600 dark:text-blue-400" }
    if (percentage >= 60) return { grade: "C", message: "Not Bad!", color: "text-yellow-600 dark:text-yellow-400" }
    return { grade: "D", message: "Keep Practicing!", color: "text-orange-600 dark:text-orange-400" }
  }

  const result = getGrade()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Quiz Complete!</h1>
          <p className="text-muted-foreground capitalize">{language} Programming Quiz Results</p>
        </div>

        <div className="space-y-6 mb-8">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-2 ${result.color}`}>{result.grade}</div>
            <p className="text-2xl font-semibold mb-1">{result.message}</p>
            <p className="text-muted-foreground">
              You scored {score} out of {total} ({percentage}%)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-secondary p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">{score}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="bg-secondary p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">{total - score}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
            <div className="bg-secondary p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-primary">{percentage}%</div>
              <div className="text-sm text-muted-foreground">Score</div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={() => router.push("/")} className="flex-1">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button onClick={() => router.push(`/quiz/${language}`)} className="flex-1">
            <RotateCcw className="w-4 h-4 mr-2" />
            Retry Quiz
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  )
}
