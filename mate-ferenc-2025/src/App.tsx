import './App.css'
import { ZsebpenzLista } from './components/ZsebpenzLista'
import { ZsebpenzStatisztika } from './components/ZsebpenzStatisztika'
import { Gomb } from './components/Gomb'

export interface zsebpenz{
  honap: string,
  osszeg: number,
  hely: "számla" | "készpénz"
}

/*utolso feladat tulmutatott a kepessegeimen, ai segitsegevel keszult*/

function App() {
  const Zsebpenz: zsebpenz[] = [
    {honap: 'január', osszeg: 1000, hely: "számla"},
    {honap: 'február', osszeg: 2000, hely: "készpénz"},
    {honap: 'március', osszeg: 3000, hely: "számla"},
    {honap: 'április', osszeg: 4000, hely: "számla"},
    {honap: 'május', osszeg: 5000, hely: "készpénz"},
    {honap: 'június', osszeg: 6000, hely: "készpénz"},
  ]

  return (
    <>
    <ZsebpenzLista zsebpenz={Zsebpenz} megjelenes='rendezettLista'/>
    <ZsebpenzStatisztika zsebpenz={Zsebpenz}/>
    <Gomb/>
    </>
  )
}

export default App
