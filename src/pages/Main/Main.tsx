import BooksList from '../../components/BooksList/BooksList'
import styles from './Main.module.scss'

const Main = () => {
  return (
    <>
      <section className={'container ' + styles.hero}>
        <h1 className={styles['hero__title']}>Знайдіть наступну книгу</h1>
        <p className={styles['hero__lead']}>Шукайте серед мільйонів видань з Open Library і додавайте їх на свою полицю.</p>
        <form className={styles['search-form']} role="search" data-demo-form>
          <label htmlFor="q" className={styles.label}>Назва, автор або ISBN</label>
          <div className={styles['search-form__row']}>
            <div className={styles.search}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
              <input id="q" name="q" type="search" value="Жадан" />
            </div>
            <button type="submit" className={styles['btn']} aria-label="Шукати">
              Шукати
            </button>
          </div>
        </form>
        <div className={styles.chips} role="group" aria-label="Жанр" data-single-select>
          <button type="button" className={styles.chip} aria-pressed="true">Усі</button>
          <button type="button" className={styles.chip} aria-pressed="false">Художня</button>
          <button type="button" className={styles.chip} aria-pressed="false">Нон-фікшн</button>
          <button type="button" className={styles.chip} aria-pressed="false">Програмування</button>
          <button type="button" className={styles.chip} aria-pressed="false">Поезія</button>
        </div>
      </section>

    <section className={styles['container results']} >
      <div className={styles['results__head']}>
        <h2 className={styles['results__title']}>Результати для «Жадан»</h2>
        <p className={styles['results__meta']}>Знайдено 6 видань · джерело: Open Library</p>
      </div>
      <div className={styles['book-grid']}>
        <BooksList books={[]} />
        {/* <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Інтернат">
            <div className={styles['cover']} 
              // style="--cover-bg: #2E4A62; --cover-fg: #FFFFFF"
            >
              <span className={styles['cover__title']}>Інтернат</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Інтернат</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2017</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="true" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article>
        <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Ворошиловград">
            <div className={styles['cover']}   
              // style="--cover-bg: #8C3B2E; --cover-fg: #FFFFFF"
            >
              <span className={styles['cover__title']}>Ворошиловград</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Ворошиловград</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2010</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="false" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article>
        <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Месопотамія">
            <div className={styles['cover']}   
              // style="--cover-bg: #3F5E3A; --cover-fg: #FFFFFF"
            >
              <span className={styles['cover__title']}>Месопотамія</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Месопотамія</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2014</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="false" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap ="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article>
        <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Депеш Мod">
            <div className={styles['cover']} 
              // style="--cover-bg: #E3B448; --cover-fg: #1B1F24"
            >
              <span className={styles['cover__title']}>Депеш Мod</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Депеш Мod</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2004</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="false" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article>
        <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Anarchy in the UKR">
            <div className={styles['cover']} 
              // style="--cover-bg: #1E1E24; --cover-fg: #FFFFFF"
            >
              <span className={styles['cover__title']}>Anarchy in the UKR</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Anarchy in the UKR</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2005</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="false" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article>
        <article className={styles['book-card']}>
          <a href="book.html" className={styles['book-card__cover-link']} aria-label="Відкрити книгу Гімн демократичної молоді">
            <div className={styles['cover']} 
              // style="--cover-bg: #5B4A7A; --cover-fg: #FFFFFF"
            >
              <span className={styles['cover__title']}>Гімн демократичної молоді</span>
              <span className={styles['cover__author']}>Сергій Жадан</span>
            </div>
          </a>
          <div className={styles['book-card__info']}>
            <a href="book.html" className={styles['book-card__title']}>Гімн демократичної молоді</a>
            <span className={styles['book-card__meta']}>Сергій Жадан · 2006</span>
          </div>
          <button type="button" className={styles['btn']} aria-pressed="false" data-toggle>
            <span className={styles['when-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className={styles['when-not-added']}><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </button>
        </article> */}
      </div>
    </section>
    </>
  )
}

export default Main