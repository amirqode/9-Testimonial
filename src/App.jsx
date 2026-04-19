import TestimonialCards from "./components/TestimonialCards"

function App() {
  return (
    <main className="flex flex-col justify-center items-center p-4 gap-20 max-w-337.5 mx-auto min-[900px]: py-16">
      <h2 className="text-3xl font-bold">نظرات کاربران</h2>
      <TestimonialCards />
    </main>
  )
}

export default App
