import Link from "next/link";
import styles from "./Button.module.css";

interface ButtonProps {
  link?: string;
  event?: () => void;
  children: React.ReactNode;
}

function Button({ children, link, event }: ButtonProps) {
  if (link) {
    return (
      <Link href={link} className={styles.btn}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles.btn} onClick={event}>
      {children}
    </button>
  );

  // Next.js V13 and below used to have to nest an anchor element in order to add attributes to <Link> component - NO LONGER REQUIRED TO DO THIS
  // <Link href={link}>
  //   <a className={styles.btn}>
  //    {children}
  //   </a>
  // </Link>
}

export default Button;
