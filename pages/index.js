import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const getStaticProps = async () => {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
  const data = await response.json()

  return {
    props: { pokemones: data.results}
  }
}

const Pokemon = ({pokemon}) => {
  const id = pokemon.url.split("/").filter(x => x).pop()
  return(
    <li><Link href={`pokemones/${id}`}>{pokemon.name}</Link></li>
  )
}

export default function Pokemones( {pokemones} ) {
  console.log(pokemones)
  return (
    <div>
      <p>Pokemones</p>
      <ul>
        {pokemones.map(pokemon => <Pokemon pokemon={pokemon} key={pokemon.name}/>)}
      </ul>
    </div>
  );
}
