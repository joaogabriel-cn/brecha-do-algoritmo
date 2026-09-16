import { QuizFlow } from "./components/QuizFlow";

export default function Home() {
  return (
    <div className="flex min-h-[100svh] justify-center bg-black">
      <main className="w-full max-w-md">
        <QuizFlow />
      </main>
    </div>
  );
}
