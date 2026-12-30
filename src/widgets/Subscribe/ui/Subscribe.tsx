import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import sendIcon from '@/shared/assets/icons/send.svg';
import emailIcon from '@/shared/assets/icons/email.svg';
import { subscribeEmail } from '../api/subscribeApi';
import './Subscribe.scss';

export function Subscribe() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);
    try {
      await subscribeEmail(email);
      setEmail('');
    } catch {
      setError('Could not subscribe. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="subscribe" aria-labelledby="subscribe-title">
      <p className="subscribe__eyebrow">Support</p>
      <h3 className="subscribe__title" id="subscribe-title">
        Subscribe Newsletter &amp; get
      </h3>
      <p className="subscribe__subtitle">Bank News</p>
      <form className="subscribe__form" onSubmit={handleSubmit}>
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

      {error && (
        <p className="subscribe__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
