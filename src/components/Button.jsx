import { Link } from 'react-router-dom';


const Button = ({text, variant, to, ...props}) => {

  const baseStyles = "block w-full text-center cursor-pointer text-[var(--color-beige)] py-3 text-4xl transition-all hover:bg-[var(--color-beige)] hover:text-black" ;

  const variantStyles = {
    primary: 'bg-[var(--color-orange)]',
    secondary: 'bg-black border border-[var(--color-beige)] ',
    newsletter : 'bg-black'
  }

  const buttonClasses = `${baseStyles} ${variantStyles[variant]}`;
  
  if (to){
    return(
      <Link to={to} className={buttonClasses} style={{ fontFamily: "Mirtha Display" }} {...props}>
        {text}
      </Link>
    );
  }

  return(
    <button className={buttonClasses} style={{ fontFamily: "Mirtha Display" }} {...props}> {text}</button>
  );
}

export default Button;