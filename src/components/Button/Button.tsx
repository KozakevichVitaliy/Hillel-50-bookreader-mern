import styles from './Button.module.scss'

interface ButtonProps extends React.PropsWithChildren {
  text: string,
  icon: React.JSX.Element,
  className?: string,
  onClick?: () => void;
}

const Button = ({ text, icon, className, onClick }: ButtonProps) => {
  return (
    <button 
        type="button" 
        className={`${styles['btn']} ${className ?? ''}`} 
        aria-pressed="true" 
        data-toggle
        onClick={onClick}
    > 
      {icon}
      {text}
      {/* <span className={styles['when-added']}>
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor"
          strokeWidth="2.4" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg> 
        {text}
      </span>
      <span className={styles['when-not-added']}>
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none"
          stroke="currentColor" 
          strokeWidth="2.4" 
          strokeLinecap="round" 
          aria-hidden="true"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg> 
        {text}
      </span> */}
    </button>
  )
}

export default Button