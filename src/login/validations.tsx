import { PasswordValidation } from "../api/validations";
import styles from "./login.module.scss";
interface IProp {
  password: string;
  passwordValidation: PasswordValidation;
}
const Validations: React.FC<IProp> = ({
  password,
  passwordValidation,
}: IProp) => {
  return (
    <div className={styles["password-validation"]}>
      <div className={styles["validation-title"]}>Password Requirements:</div>
      <ul className={styles["validation-list"]}>
        <li className={password.length >= 8 ? styles.valid : styles.invalid}>
          At least 8 characters
        </li>
        <li className={/[A-Z]/.test(password) ? styles.valid : styles.invalid}>
          At least 1 uppercase letter
        </li>
        <li className={/[a-z]/.test(password) ? styles.valid : styles.invalid}>
          At least 1 lowercase letter
        </li>
        <li
          className={
            /[!@#$%^&*(),.?":{}|<>]/.test(password)
              ? styles.valid
              : styles.invalid
          }
        >
          At least 1 special character
        </li>
      </ul>

      {password && (
        <div className={styles["strength-meter"]}>
          <div className={styles["strength-label"]}>
            Password Strength: {passwordValidation.strength}
          </div>
          <div className={styles["strength-bar"]}>
            <div
              className={`${styles["strength-fill"]} ${
                styles[passwordValidation.strength]
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Validations;
