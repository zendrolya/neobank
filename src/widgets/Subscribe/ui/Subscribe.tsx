import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import sendIcon from '@/shared/assets/icons/send.svg';
import emailIcon from '@/shared/assets/icons/email.svg';
import { subscribeEmail } from '../api/subscribeApi';
import './Subscribe.scss';

export function Subscribe() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await subscribeEmail(email);
      setEmail('');
    } catch (err) {
      console.error('Subscribe failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="subscribe" aria-labelledby="subscribe-title">
      <p className="subscribe__eyebrow">Support</p>
      <h3 className="subscribe__title">Subscribe Newsletter &amp; get</h3>
      <h4 className="subscribe__subtitle">Bank News</h4>
      <form className="subscribe__form" onSubmit={handleSubmit} noValidate>
        <div className="subscribe__field">
          <img
            src={emailIcon}
            className="subscribe__email-icon"
            draggable={false}
            alt="Email Icon"
            aria-hidden="true"
          />
          <input
            type="email"
            name="email"
            className="subscribe__input"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email"
            autoComplete="email"
          />
        </div>

        <Button
          type="submit"
          className="subscribe__btn"
          variant="subscribe"
          size="sm"
          iconLeft={
            <img
              src={sendIcon}
              className="subscribe__send-icon"
              draggable={false}
              alt="Send icon"
              aria-hidden="true"
            />
          }
        >
          Subscribe
        </Button>
      </form>
    </section>
  );
}
