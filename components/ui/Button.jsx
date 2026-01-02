export function Button({ children, href, variant = "primary", className = "", type = "button", ...props }) {
  const baseStyles = "px-8 py-3 rounded-lg font-semibold transition-all inline-block text-center"

  const variants = {
    primary: "bg-[rgb(180,160,120)] text-[rgb(10,10,15)] hover:bg-[rgb(200,180,140)] hover:scale-105",
    secondary:
      "bg-[rgb(30,30,40)] text-gray-200 border border-[rgb(40,40,50)] hover:border-[rgb(180,160,120)] hover:scale-105",
  }

  const styles = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={styles} {...props}>
      {children}
    </button>
  )
}
