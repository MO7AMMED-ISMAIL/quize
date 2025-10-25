"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, FileCode, Braces, Box } from "lucide-react"
import { useRouter } from "next/navigation"

const languages = [
  { id: "c", name: "C", icon: Code2, color: "bg-blue-500" },
  { id: "cpp", name: "C++", icon: Code2, color: "bg-blue-600" },
  { id: "html", name: "HTML", icon: FileCode, color: "bg-orange-500" },
  { id: "css", name: "CSS", icon: Braces, color: "bg-blue-400" },
  { id: "javascript", name: "JavaScript", icon: FileCode, color: "bg-yellow-500" },
  { id: "oop", name: "OOP Concepts", icon: Box, color: "bg-purple-600" },
]

export default function LanguageSelector() {
  const router = useRouter()

  const handleLanguageSelect = (languageId: string) => {
    router.push(`/quiz/${languageId}`)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-balance">Programming Language Quiz</h1>
        <p className="text-xl text-muted-foreground text-balance">
          Test your knowledge with 40 questions in 40 minutes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {languages.map((language) => {
          const Icon = language.icon
          return (
            <Card
              key={language.id}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => handleLanguageSelect(language.id)}
            >
              <div className="flex flex-col items-center gap-4">
                <div className={`${language.color} p-4 rounded-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">{language.name}</h2>
                <Button className="w-full bg-transparent" variant="outline">
                  Start Quiz
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-12 max-w-2xl mx-auto">
        <Card className="p-6 bg-secondary">
          <h3 className="text-lg font-semibold mb-3">Quiz Information</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              40 questions per quiz
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              40 minutes time limit
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Mix of easy, medium, and hard questions
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Instant results after completion
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
