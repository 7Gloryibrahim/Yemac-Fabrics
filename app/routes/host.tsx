import type { Route } from "./+types/host";
import { Welcome } from "../welcome/welcome";
import Nav from "./Nav";
import Hero from "./hero";
import Collections from "./collections";
import Featured from "./popular";
import Popular from "./popular";
import Lace from "./lace";
import Ankara from "./ankara";
import SmoothScroll from "./smoothscroll";

// export function meta({}: Route.MetaArgs) {
 
// }

export default function Home() {
  return(
  <main>
    <Nav/>
    <Hero/>
    <Collections/>
    <Popular/>
    <Lace/>
    <Ankara/>
  <Welcome />
  <SmoothScroll/>
</main>
  )
}
