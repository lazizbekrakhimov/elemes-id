import { Category, Footer, Header, Hero, Trending } from "./modules/index"

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Category />
        <Trending />
      </main>
      <Footer />
    </>
  )
}

export default App