import { useState, useEffect } from 'react'
import type { Book } from '../../types/types'
import BooksList from '../../components/BooksList/BooksList'
import SearchForm from '../../components/SearchForm/SearchForm'
import styles from './Main.module.scss'
import ChipsList from '../../components/ChipsList/ChipsList'

const Main = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('')
  const [books, setBooks] = useState<Book[]>([]) 

  const handleSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log(searchQuery)
  } 

  const handleChangeQuery = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value)
  }

  const handleChangeCategory = (category: string) => {
    setCategory(category)
  }

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`https://6ac9270bfd7c536b1bda89ef.mockapi.io/books`)
        if (!response.ok) {
          throw new Error('Failed to fetch books')
        }
        const data = await response.json()
        setBooks(data)
        console.log(data)
      } catch (err) {
        console.error(err instanceof Error ? err.message : err)
      }
    }
    fetchBooks()
  }, [])

  return (
    <>
      <section className={'container ' + styles.hero}>
        <h1 className={styles['hero__title']}>Знайдіть наступну книгу</h1>
        <p className={styles['hero__lead']}>
          Шукайте серед мільйонів видань з Open Library і додавайте їх на свою полицю.
        </p>
        <SearchForm 
          searchQuery={searchQuery} 
          onChange={handleChangeQuery} 
          onSubmit={handleSubmitForm} 
        />
        <ChipsList 
          selectedCategory={category}
          onSelectCategory={handleChangeCategory}
        />
        
      </section>

      <section className={'container ' + styles.results} >
        <div className={styles['results__head']}>
          <h2 className={styles['results__title']}>Результати для «Жадан»</h2>
          <p className={styles['results__meta']}>Знайдено 6 видань · джерело: Open Library</p>
        </div>
        <BooksList books={books} />
      </section>
    </>
  )
}

export default Main