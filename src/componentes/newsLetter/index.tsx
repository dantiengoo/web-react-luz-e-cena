import styles from './NewsLetter.module.css'
import Fieldset from '../fieldSet';
import InputText from '../inputText';
import Button from '../button';

const NewsLetter = () => {
  return (
    <section className={styles.newsLetter}>
      <h2 className={styles.titulo}>Inscreva-se para ganhar descontos!</h2>
      <form className={styles.form}>
        <Fieldset>
          <InputText placeholder='Digite seu melhor email' />
        </Fieldset>
        <Button variant='default' type="submit">
          Inscreva-se
        </Button>
      </form>
    </section>
  )
}

export default NewsLetter
