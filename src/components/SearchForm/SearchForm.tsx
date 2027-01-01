import styles from './SearchForm.module.scss'

interface SearchFormProps {
  searchQuery: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}

const SearchForm = ({ searchQuery, onChange, onSubmit }: SearchFormProps) => {
  
  return (
    <form 
      className={styles['search-form']} 
      role="search" 
      data-demo-form
      onSubmit={onSubmit}
    >
      <label htmlFor="q" className={styles.label}>Назва, автор або ISBN</label>
      <div className={styles['search-form__row']}>
        <div className={styles.search}>
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round" 
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input id="q" name="q" type="search" value={searchQuery} onChange={onChange} />
        </div>
        <button type="submit" className={styles['btn']} aria-label="Шукати">
          Шукати
        </button>
      </div>
    </form>
  )
}

export default SearchForm