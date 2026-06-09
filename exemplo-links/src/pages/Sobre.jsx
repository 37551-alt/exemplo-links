import styles from './Sobre.module.css'
import sobreGif from '../assets/sobre.gif'


function Sobre() {
  return (
    <div className={styles.sobre}>
      <img src={sobreGif} alt="" />
      <h1>Sobre</h1>
    </div>
  )
}

export default Sobre
