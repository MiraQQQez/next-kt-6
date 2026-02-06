import styles from './SassDemo.module.scss';

// Компонент для демонстрации возможностей SASS
export default function SassDemo() {
  return (
    <div className={styles.sassDemo}>
      <h2 className={styles.sassDemo__title}>
        Демонстрация SASS в Next.js
      </h2>
      
      <div className={styles.sassDemo__grid}>
        {/* Основная карточка */}
        <div className={styles.sassDemo__card}>
          <div className={styles.sassDemo__card__icon}>
            🎨
          </div>
          <h3 className={styles.sassDemo__card__title}>
            Переменные SASS
          </h3>
          <p className={styles.sassDemo__card__text}>
            Использование переменных для цветов, теней и breakpoints. 
            Легкое управление темой проекта из одного места.
          </p>
          <button className={styles.sassDemo__card__button}>
            Подробнее
          </button>
        </div>
        
        {/* Акцентная карточка */}
        <div className={`${styles.sassDemo__card} ${styles['sassDemo__card--accent']}`}>
          <div className={styles.sassDemo__card__icon}>
            ⚡
          </div>
          <h3 className={styles.sassDemo__card__title}>
            Миксины
          </h3>
          <p className={styles.sassDemo__card__text}>
            Переиспользуемые миксины для карточек и кнопок. 
            DRY принцип в действии!
          </p>
          <button className={styles.sassDemo__card__button}>
            Изучить
          </button>
        </div>
        
        {/* Карточка успеха */}
        <div className={`${styles.sassDemo__card} ${styles['sassDemo__card--success']}`}>
          <div className={styles.sassDemo__card__icon}>
            ✨
          </div>
          <h3 className={styles.sassDemo__card__title}>
            Вложенность
          </h3>
          <p className={styles.sassDemo__card__text}>
            Организация CSS с помощью вложенных селекторов. 
            Читаемый и структурированный код.
          </p>
          <button className={styles.sassDemo__card__button}>
            Попробовать
          </button>
        </div>
        
        {/* Карточка опасности */}
        <div className={`${styles.sassDemo__card} ${styles['sassDemo__card--danger']}`}>
          <div className={styles.sassDemo__card__icon}>
            🚀
          </div>
          <h3 className={styles.sassDemo__card__title}>
            Функции
          </h3>
          <p className={styles.sassDemo__card__text}>
            Использование функций для работы с цветами 
            и другими значениями в SASS.
          </p>
          <button className={styles.sassDemo__card__button}>
            Запустить
          </button>
        </div>
      </div>
      
      {/* Секция с кнопками */}
      <div className={styles.sassDemo__buttons}>
        <button className={styles.sassDemo__buttons__btn}>
          Primary
        </button>
        <button className={`${styles.sassDemo__buttons__btn} ${styles['sassDemo__buttons__btn--secondary']}`}>
          Secondary
        </button>
        <button className={`${styles.sassDemo__buttons__btn} ${styles['sassDemo__buttons__btn--accent']}`}>
          Accent
        </button>
        <button className={`${styles.sassDemo__buttons__btn} ${styles['sassDemo__buttons__btn--success']}`}>
          Success
        </button>
        <button className={`${styles.sassDemo__buttons__btn} ${styles['sassDemo__buttons__btn--danger']}`}>
          Danger
        </button>
      </div>
    </div>
  );
}
