import { useState } from 'react'
import styles from './section2.module.scss'
import logo from '../img/logo.png'
import log from '../img/log.png'
import image24 from '../img/image24.png'
import image9 from '../img/image9.svg'
import image10 from '../img/image10.svg'
import { Link } from 'react-router-dom'
function Section2() {
  const [count, setCount] = useState(0)

  return (
    <>
       <header>
               <img src={logo}/>
               <div className={styles.head}>
                 <Link to='/section1'> Главная</Link>
                 <a href="">ChatGPT</a>
                 <a href="">Midjourney</a>
                 <a href="">Отзывы</a>
                 <a href="">Тарифы</a>
                 <a href="">API</a>
                 <a href="">Вопросы</a>
                 <Link to='/section3'> Блог</Link>
               </div>
               <button>Авторизация</button>
             </header>
             <main>
               <section className={styles.sec1}>
                 <div>
                   <p>Главная</p>
                   <p className={styles.pp1}>→</p>
                   <p className={styles.bb1}>Блог</p>
                   <p className={styles.pp1}>→</p>
                   <p className={styles.pp2}>5 лайфхаков, как использовать ChatGPT на полную</p>
                 </div>
                 <img src={image24}/>
               </section>
               <section className={styles.sec2}>
                 <h1>5 лайфхаков, как использовать ChatGPT на полную</h1>
                 <p>ChatGPT — инструмент, который сделает за вас всю работу. Напишет бизнес-план, рекламную статью, серию постов или программный код для игры. Но это не совсем так, есть важное уточнение. Всё это нейросеть сгенерирует, только когда пользователь знает, как работать с ней правильно. Да, чат-ботом надо уметь управлять. Вот 5 лайфхаков ChatGPT, которые сделают результаты работы с нейросетью более эффективными.</p>
                 <p>Спойлер: Все рассмотренные ниже лайфхаки иллюстрировались на сервисе Chad, который подключён к приоритетной версии ChatGPT. Chad даёт доступ к нейросети от OpenAI российским пользователям.</p>
                 <div></div>
                 <h2>Лайфхак 1 — формулировать детальный запрос</h2>
                 <p>Чтобы получить от ChatGPT развёрнутый ответ, нужно задать ему структурный подробный запрос. Абстрактный запрос без условий и целей даст ответ не сильно лучше обычного гугла. Лучше всего формулировать запрос по конкретному шаблону. На языке нейросетей это называется промпт.</p>
                 <p>В чём суть. Промпт — это формулировка запроса в ChatGPT. Чем больше критериев в запросе, тем эффективнее будет промпт и точнее ответ. Чат-боту нужно обозначить условия, цели, обстоятельства и ограничения.</p>
                 <p>Как это работает. Когда тема запроса требует глубокого вовлечения, нужно в нём уточнять весь контекст задачи. Обычно пользователь запрашивает написать текст в формате инструкции, чек-листа, статьи или плана. Правильный промпт под эту задачу выглядит примерно так:</p>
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

export default Section2
