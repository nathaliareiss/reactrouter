import { useParams } from "react-router-dom"



const Informa = () => {
    const {id}= useParams()

  return (
    <div>
        <h1>Mais informacoes sobre o produto {id}

        </h1>
    </div>
  )
}

export default Informa