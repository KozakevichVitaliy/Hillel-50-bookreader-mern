import styles from './ChipsList.module.scss'
import { categories } from '../../constants'

interface ChipsListProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void
}

const ChipsList = ({ selectedCategory, onSelectCategory }: ChipsListProps) => {
  const isSelectedAll = selectedCategory === 'all';

  return (
    <div className={styles.chips} role="group" aria-label="Жанр" data-single-select>
      <button 
        type="button" 
        className={styles.chip} 
        aria-pressed={isSelectedAll}
        onClick={() => onSelectCategory('all')}
      >
        Всі
      </button>
      {categories.map((category) => {
        const isSelected = selectedCategory === category; 
        
        return (
          <button 
            key={category}
            type="button" 
            className={styles.chip} 
            aria-pressed={isSelected}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default ChipsList