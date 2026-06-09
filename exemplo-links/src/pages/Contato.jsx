import styles from './Contato.module.css'
import contatoGif from '../assets/conato.gif'

function Contato() {
  return (
    <div className={styles.contato}>
      <img src={contatoGif} alt="" />
      <h1>Contato</h1>
    </div>
  )
}

export default Contato
