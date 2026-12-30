import { Button } from '@/shared/ui/Button';
import { CurrencyRates } from '@/widgets/currency-rates';
import { News } from '@/widgets/news';
import { Subscribe } from '@/widgets/subscribe';
import cardImage1 from '@/shared/assets/images/cardImage/cardImage1.svg';
import cardImage2 from '@/shared/assets/images/cardImage/cardImage2.svg';
import cardImage3 from '@/shared/assets/images/cardImage/cardImage3.svg';
import cardImage4 from '@/shared/assets/images/cardImage/cardImage4.svg';
import featuresIllustration from './assets/images/illustration.svg';
import hugeGlobal from './assets/images/huge-global.svg';
import './HomePage.scss';

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-section__wrapper">
          <h2 className="hero-section__title">
            Choose the design you like and apply for card right now
          </h2>
          <Button className="hero-section__button" variant="primary" size="md">
            Choose the card
          </Button>
        </div>

        <div className="hero-section__cards">
          <img
            src={cardImage1}
            className="hero-section__card-img"
            aria-hidden="true"
            alt="Image of the first version of the card"
            draggable={false}
          />
          <img
            src={cardImage2}
            className="hero-section__card-img"
            aria-hidden="true"
            alt="Image of the second version of the card"
            draggable={false}
          />
          <img
            src={cardImage3}
            className="hero-section__card-img"
            aria-hidden="true"
            alt="Image of the third version of the card"
            draggable={false}
          />
          <img
            src={cardImage4}
            className="hero-section__card-img"
            aria-hidden="true"
            alt="Image of the fourth version of the card"
            draggable={false}
          />
        </div>
      </section>

      <section className="features-section">
        <img
          src={featuresIllustration}
          className="features-section__img"
          draggable={false}
          alt="Features Illustration"
          aria-hidden="true"
        />
        <div className="features-section__wrapper">
          <h3 className="features-section__title">
            We Provide Many Features You Can Use
          </h3>
          <p className="features-section__description">
            You can explore the features that we provide with fun and have their
            own functions each feature
          </p>
          <ul className="features-section__list">
            <li className="features-section__item">
              Powerfull online protection.
            </li>
            <li className="features-section__item">
              Cashback without borders.
            </li>
            <li className="features-section__item">Personal design</li>
            <li className="features-section__item">
              Work anywhere in the world
            </li>
          </ul>
        </div>
      </section>

      <CurrencyRates />

      <section className="worldwide-section">
        <div className="worldwide-section__wrapper">
          <h3 className="worldwide-section__title">
            You can use our services anywhere in the world
          </h3>
          <p className="worldwide-section__description">
            Withdraw and transfer money online through our application
          </p>
        </div>
        <img
          src={hugeGlobal}
          className="worldwide-section__img"
          draggable={false}
          alt="Huge Global Illustration"
          aria-hidden="true"
        />
      </section>

      {/* Заглушка в соответствии с заданием */}
      <News />

      <Subscribe />
    </>
  );
}
