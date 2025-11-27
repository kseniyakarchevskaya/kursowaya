import { useState } from 'react'
import styles from './section1.module.scss'
import logo from '../img/logo.png'
import log from '../img/log.png'
import image9 from '../img/image9.svg'
import image10 from '../img/image10.svg'
import komp from '../img/komp.png'
import karta from '../img/karta.png'
import het from '../img/het.png'
import flag from '../img/flag.png'
import chas from '../img/chas.png'
import zep from '../img/zep.png'
import soo from '../img/soo.png'
import pal from '../img/pal.png'
import gal from '../img/gal.png'
import knig from '../img/knig.png'
import yes from '../img/yes.png'
import frame from '../img/frame.png'
import e1 from '../img/e1.png'
import e2 from '../img/e2.png'
import e3 from '../img/e3.png'
import e4 from '../img/e4.png'
import e5 from '../img/e5.png'
import e6 from '../img/e6.png'
import close from '../img/close.png'
import war from '../img/warning.png'
import vec from '../img/Vector.png'
import { Link } from 'react-router-dom'

function Section1() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <img src={logo}/>
        <div className={styles.head}>
          <a href="">Главная</a>
          <Link to='/section2'> ChatGPT</Link>
          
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
          <div className={styles.left}>
            <h1>ZlonGPT - нейросети онлайн бесплатно</h1>
            <p>Сервис ZionGPT разработан профессионалами, для профессионалов.
              ChatGPT. Midjourney, и другие нейросети в одном сервисе на Русском языке,
              без VPN с поддержкой Русских банковских карт!</p>
            <div className={styles.but}>
              <button>Начать бесплатно</button>
              <p>Попробуй бесплатно!</p>
            </div>
          </div>
          <img src={komp}/>
        </section>
        <section className={styles.sec2}>
          <h2>Как работает Chad?</h2>
          <div className={styles.verh}>
            <div className={styles.flag}>
              <img src={flag}/>
              <p>Поддерживает русский язык и интерфейс</p>
            </div>
            <div className={styles.flag}>
              <img src={chas}/>
              <p>Быстрые ответы без очереди и остановок на час</p>
            </div>
            <div className={styles.flag}>
              <img src={het}/>
              <p>Доступ без VPN</p>
            </div>
            <div className={styles.flag}>
              <img src={karta}/>
              <p>Не нужен номер телефона и иностранная карта</p>
            </div>
          </div>

          <div className={styles.niz}>
            <div className={styles.flag2}>
              <div className={styles.vv}>
                <img src={pal}/>
                <p className={styles.bols}>Создавайте контент</p>
                <p>Создавайте уникальные изображения и текст для любых социальных сетей</p>
              </div>
            </div>
            <div className={styles.flag2}>
              <div className={styles.vv}>
                <img src={gal}/>
                <p className={styles.bols}>Экономьте время</p>
                <p>Экономьте ваше время для решения рутинных задач с помощью готовых шаблонов</p>
              </div>
            </div>
            <div className={styles.flag2}>
              <div className={styles.vv}>
                <img src={knig}/>
                <p className={styles.bols}>Используйте в учебе</p>
                <p>Ищите любую информацию, решайте тесты, создавайте рефераты в один клик</p>
              </div>
            </div>
            <div className={styles.flag2}>
              <div className={styles.vv}>
                <img src={zep}/>
                <p className={styles.bols}>Создавайте код</p>
                <p>Редактируйте и создавайте любой код, учитесь новому и исправляйте ошибки</p>
              </div>
            </div>
            <div className={styles.flag2}>
              <div className={styles.vv}>
                <img src={soo}/>
                <p className={styles.bols}>Улучшайте текст</p>
                <p>Редактируйте любой текст, увеличивайте оригинальность, создавайте лучший текст под любые задачи</p>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.sec3}>
          <h3>Сообщество и отзывы</h3>
          <p className={styles.as}>Поддержка, обновления и отзывы о сервисе в Telegram чате</p>

          <div className={styles.otz}>
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e1}/>
                    <p>Вита <span>@wintervi</span></p>
                  </div>
                  <p>Спасибо за бот! Использовала для копирайта в соцсетях, подкинул классные идеи для рубрик. Работает быстрее, чем обычный и не тупит, так как не нужен VPN</p>
                </div>
              </div>
          
           
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e2}/>
                    <p>Данил <br /><span>@stllgeekin</span></p>
                  </div>
                  <p>Реально крутой бот!!! Парился с научкой пол года, покупал турецкую карту, для регистрации, потом переводил с английского... А тут, быстро, без очередии без всяких заморочек!</p>
                </div>
              </div>
          
           
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e3}/>
                    <p>Денис <br /><span>@denisshvts</span></p>
                  </div>
                  <p>Пользовался для проги в универе на python все работает четко, спасибо</p>
                </div>
              </div>
          
           
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e4}/>
                    <p>Миша <br /><span>@dancerflexerr</span></p>
                  </div>
                  <p>Крутяк! Юзаю, чтобы писать код, для вуза функционала хватает. Поддерживает разные языки программирования. Нет проблем с регистрацией, не нужна фейк симка</p>
                </div>
              </div>
          
           
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e5}/>
                    <p>Маша <br /><span>@solo_maa</span></p>
                  </div>
                  <p>Суперский продукт. Упрощает множество задач. Это станет максимально комфортным механизмом для тех, кто все время откладывал мороку с регистрацией на оригинальном сайте.</p>
                </div>
              </div>
          
           
              <div className={styles.otz1}>
                <div className={styles.xx}>
                  <div className={styles.xx1}>
                    <img src={e6}/>
                    <p>Саша <br /><span>@orthdxbully</span></p>
                  </div>
                  <p>Очень быстро и удобно все работает, рад что теперь не нужно париться с VPN! Работает быстрее чем оригинальный и на русском ответы получаются на много лучше!</p>
                </div>
              </div>
           </div>

        </section>
        <section className={styles.sec4}>
          <h4>API Midjourney и ChatGPT</h4>
          <div className={styles.chet}>
            <div className={styles.le1}>
              <p className={styles.zagl}>Интегрируйте ChatGPT и Midjourney в ваши проекты, пишите плагины!</p>
              <div className={styles.galo}>
                <img src={yes}/>
                <p>Настоящий Midjourney 5.3 <br />- 0.2 копейки за каждый запрос</p>
              </div>
              <div className={styles.galo}>
                <img src={yes}/>
                <p>Настоящий ChatGPT <br /> - 0.2 копейки за каждый запрос</p>
              </div>
              <p>Смотреть документацию</p>
            </div>
            <img src={frame}/>
          </div>
        </section>

        <section className={styles.sec5}>
          <h5>Выберите тарифный план</h5>
          <div className={styles.tarif}>
              <div className={styles.tar1}>
                <div className={styles.d1}>
                  <p className={styles.tex}>Тариф PRO за 1 ₽ 1  месяц</p>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Доступ без VPN</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Не нужен номер телефона и иностранная карта</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Безлимит GPT 3,5 Turbo</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>25 запросов в день к Midjourney</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>25 запросов в день к GPT4</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={close}/>
                    <p>Доступ к Api GPT и Midjourney</p>
                  </div>
                  <button>Выбрать тариф</button>
                </div>
              </div>

              <div className={styles.tar2}>
                <button className={styles.vibor}>Чаще всего выбирают</button>
                <div className={styles.d11}>
                  <p className={styles.tex1}>Тариф PRO за 1 ₽ 1  месяц</p>
                  <div className={styles.galoch1}>
                    <img src={yes}/>
                    <p>Доступ без VPN</p>
                  </div>
                  <div className={styles.galoch1}>
                    <img src={yes}/>
                    <p>Не нужен номер телефона и иностранная карта</p>
                  </div>
                  <div className={styles.galoch1}>
                    <img src={yes}/>
                    <p>Безлимит GPT 3,5 Turbo</p>
                  </div>
                  <div className={styles.galoch1}>
                    <img src={yes}/>
                    <p>25 запросов в день к Midjourney</p>
                  </div>
                  <div className={styles.galoch1}>
                    <img src={yes}/>
                    <p>25 запросов в день к GPT4</p>
                  </div>
                  <div className={styles.galoch1}>
                    <img src={close}/>
                    <p>Доступ к Api GPT и Midjourney</p>
                  </div>
                  <button>Выбрать тариф</button>
                  <div className={styles.voskl}>
                    <img src={war}/>
                    <p>Первый месяц за 1 рубль далее по 599₽ в месяц</p>
                  </div>
                </div>
              </div>

              <div className={styles.tar1}>
                <div className={styles.d1}>
                  <p className={styles.tex}>Тариф PRO за 1 ₽ 1  месяц</p>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Доступ без VPN</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Не нужен номер телефона и иностранная карта</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>Безлимит GPT 3,5 Turbo</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>25 запросов в день к Midjourney</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={yes}/>
                    <p>25 запросов в день к GPT4</p>
                  </div>
                  <div className={styles.galoch}>
                    <img src={close}/>
                    <p>Доступ к Api GPT и Midjourney</p>
                  </div>
                  <button>Выбрать тариф</button>
                </div>
              </div>
          </div>
        </section>
        <section className={styles.sec6}>
          <h6>Часто задаваемые вопросы</h6>
          <div className={styles.chad}>
            <div className={styles.oo1}>
              <p>Как и на какой версии работает Chad?</p>
              <img src={vec}/>
            </div>
            <div className={styles.oo11}>
              <p>Что будет, если израсходуются лимит слов раньше <br /> окончания месяца?</p>
              <img src={vec}/>
            </div>
            <div className={styles.oo1}>
              <p>Как считается количество слов, указанное в тарифах?</p>
              <img src={vec}/>
            </div>
            <div className={styles.oo1}>
              <p>Почему сервис платный?</p>
              <img src={vec}/>
            </div>
            <div className={styles.oo1}>
              <p>Если у меня возникнут вопросы или сложности, мне помогут?</p>
              <img src={vec}/>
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

export default Section1