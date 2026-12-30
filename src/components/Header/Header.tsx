import { Link, NavLink } from 'react-router'
import Container from '../Container/Container'
import styles from './Header.module.scss'

const Header = () => {
  return (
    <header className={styles['site-header']}>
      <Container className={styles['site-header__inner']}>
      {/* <div className={styles['container'] + ' ' + styles['site-header__inner']}> */}
      <Link to="/" className={styles['logo']}>
        <svg 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.8"
          strokeLinecap="round" 
          strokeLinejoin="round" 
          aria-hidden="true"
        >
          <rect x="3" y="4" width="4" height="16" rx="1" />
          <rect x="9" y="4" width="4" height="16" rx="1" />
          <path d="M15.2 5.6l3.6-1 3.4 14.6-3.6 1z" />
        </svg>
        <span className={styles['logo__text']}>Полиця</span>
      </Link>
      <nav className={styles['main-nav']} aria-label="Головне меню">
        <NavLink to="/">Пошук</NavLink>
        <NavLink to="/shelf">Моя полиця</NavLink>
        <NavLink to="/profile">Профіль</NavLink>
        {/* <a href="index.html" aria-current="page">Пошук</a>
        <a href="shelf.html">Моя полиця</a>
        <a href="profile.html">Профіль</a> */}
      </nav>
      <div className={styles['user-menu']}>
        <Link 
          to="/login" 
          className={styles['user-menu__logout']}
          >
            Вийти
        </Link>
        <Link 
          to="/profile" 
          className={styles['avatar']} aria-label="Профіль Олени Мельник"
          >
            ОМ
        </Link>
      </div>
      {/* </div> */}
      </Container>
    </header>
  )
}

export default Header