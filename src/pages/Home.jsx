import Hero from "../components/Hero"
import Channels from "../components/Channels"
import ProductosSlider from "../components/ProductosSlider"
import Separator from "../components/Separator"
import Compromiso from "../components/Compromiso"
import Aliados from "../components/Aliados"
import Blog from "../components/Blog"

export default function Home() {
  return (
    <>
      <Hero />
      <Separator color="#ffffff" height={200} />
      <ProductosSlider />
      <Separator color="#ffffff" height={30} />
      <Compromiso/>
      <Separator color="#ffffff" height={30} />
      <Aliados/>
      <Blog/>
    </>
  )
}
