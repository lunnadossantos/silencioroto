import { Link } from 'react-router-dom';


const Button = ({text, variant, to, ...props}) => {

  const baseStyles = "block w-full text-center cursor-pointer text-beige py-3 text-4xl transition-all hover:bg-beige hover:text-black" ;

  const variantStyles = {
    primary: 'bg-orange',
    secondary: 'bg-black border border-beige ',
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