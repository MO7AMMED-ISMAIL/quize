import QuizInterface from "@/components/quiz-interface"

export default async function QuizPage({
  params,
}: {
  params: Promise<{ language: string }>
}) {
  const { language } = await params
  return <QuizInterface language={language} />
}
