import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"

/**
 * Nota: Para poder renderizar imagenes que no se encuentren en
 * nuestra app fue necesario añadir image{ domain: [...]} en el archivo
 * de next.config.mjs
 * Nota: Para poder usar styled-component en next es necesario instalar
 * una segunda dependencia:
 * 1.- npm i -S styled-components
 * 2.- npm i -S -D babel-plugin-styled-components
 */

const Pokemon = ({ data }) => {
  const router = useRouter()
  console.log(router)

  if (router.isFallback) {
    return <p>Cargando...</p>
  }
  return (
    <div>
      <h1>{data.name} número #{data.id}</h1>
      <Image src={data.sprites.front_default} width={400} height={400} alt="" />
      <Link href="/" >Volver al inicio</Link>
    </div>
  )
}


export default Pokemon

export const getStaticProps = async ({ params } /*props*/) => {
  // console.log(props)
  // console.log(params)

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.id}`)
  const data = await response.json()

  return { props: { data } }
}

/**
 * Con esta función de manera estatica se recorren los caminos,
 * en este caso solo bulbasaur e yvisaur seran los unicos que
 * se verán porque su ID es 1 y 2.
 */
export const getStaticPaths = async () => {
  const paths = [
    { params: { id: "1" } },
    { params: { id: "2" } },
  ]

  return {
    paths: paths,
    fallback: true,
  }
}

// // para importar al servidor
// export const getServerSideProps = async ({params} /*props*/) => {
//   // console.log(props)
//   // console.log(params)

//   const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.id}`)
//   const data = await response.json()


//   return {props: {data}}
// }
