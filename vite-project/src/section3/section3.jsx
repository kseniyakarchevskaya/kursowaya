import { useState } from 'react'
import styles from './section3.module.scss'
import logo from '../img/logo.png'
import p1 from '../img/p1.png'
import p2 from '../img/p2.png'
import p3 from '../img/p3.jpg'
import p4 from '../img/p4.jpg'
import p5 from '../img/p5.jpg'
import log from '../img/log.png'
import image9 from '../img/image9.svg'
import image10 from '../img/image10.svg'
import { Link } from 'react-router-dom'

function ProductCard(props) {
  return (
    <div className={styles.productcard}>
      <img src={props.image} className={styles.shad} />
      <p className={styles.ppp2}>5 лайфхаков ChatGPT</p>
      <p className={styles.ppp1}>Как использовать ChatGPT на полную</p>
    </div>
    
  );
}
const products = [
  {id: 1, image: p1},
  {id: 2, image: p2},
  {id: 3, image: p3},
  {id: 4, image: p4},
  {id: 5, image: p5},
  {id: 6, image: p2},
  {id: 7, image: p1},
  {id: 8, image: p3},
  {id: 9, image: p4},
  {id: 10, image: p3},
  {id: 11, image: p5},
  {id: 12, image: p2},
  {id: 13, image: p5},
  {id: 14, image: p3},
  {id: 15, image: p2},
  {id: 16, image: p1},
];

function Section3() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <img src={logo}/>
        <div className={styles.head}>
          <Link to='/section1'> Главная</Link>
         <Link to='/section2'> ChatGPT</Link>
          <a href="">Midjourney</a>
          <a href="">Отзывы</a>
          <a href="">Тарифы</a>
          <a href="">API</a>
          <a href="">Вопросы</a>
          <a href="">Блог</a>
        </div>
        <button>Авторизация</button>
      </header>    
      <main>
        <section className={styles.sec1}>
          <div>
            <div className={styles.glv}>
              <p>Главная</p>
              <p className={styles.pp1}>Блог</p>
            </div>
            
            <div className={styles.productsgrid}>
              {products.map(product => (
                <ProductCard key={product.id} image={product.image}/>
              ))}
            </div>
         </div>     
        </section>    
      </main>
      <footer>
                     <div className={styles.fot1}>
                       <img src={log}/>
                       <div className={styles.fot2}>
                         <a href="">Что может</a>
                         <a href="">Как работает</a>
                         <a href="">Отзывы</a>
                         <a href="">Тарифы</a>
                         <a href="">Для бизнеса</a>
                         <a href="">Вопросы</a>
                         <a href="">Блог</a>
                       </div>
                       <div className={styles.fot3}>
                         <p>hello@chadgpt.ru</p>
                         <img src={image9}/>
                         <img src={image10}/>
                       </div>
                     </div>
                     <div className={styles.polos}></div>
                     <div className={styles.fot4}>
                       <p className={styles.p1}>При использовании сервиса вы соглашаетесь c правилами использования. Мы не имеем отношения к OpenAI, не распространяем их ПО. Условия использования Chad.</p>
                       <p>© 2022 — 2023 «Chad» Политика конфиденциальности</p>
                     </div>
                   </footer>
    </>
  )
}

export default Section3
