import styles from './Button.module.css'

function Button({ children, onClick, type, htmlType = "button", disabled }) {
    return (
        <button
          className={`${styles.btn} ${styles[type]}`}
          disabled={disabled}
          onClick={onClick}
          type={htmlType}
        >
          {children}  
        </button>
    )
}

export default Button
