import './Container.scss'

interface ContainerProps extends React.PropsWithChildren {
  className?: string
}

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={'container ' + (className ? ` ${className}` : '')}>
      {children}
    </div>
  )
}

export default Container