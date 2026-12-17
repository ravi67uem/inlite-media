import { useState, type FormEvent, type RefObject } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { services } from './content';

export function Enquiry({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const [draftReady, setDraftReady] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const details = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone / WhatsApp: ${data.get('phone') || 'Not provided'}`,
      `Company or brand: ${data.get('brand') || 'Not provided'}`,
      `Services: ${data.getAll('services').join(', ') || 'Not specified'}`,
      `Budget: ${data.get('budget') || 'Not specified'}`,
      `Timeline: ${data.get('timeline') || 'Not specified'}`,
      `How they heard about us: ${data.get('referredBy') || 'Not specified'}`,
      '',
      'About the project:',
      String(data.get('details') || ''),
    ].join('\n');
    const subject = `Project enquiry from ${data.get('name')}`;
    window.location.href = `mailto:hello@inlitemedia.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
    setDraftReady(true);
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="projectTitle"
      onClose={() => setDraftReady(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="modal">
        <button
          className="close"
          aria-label="Close enquiry"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2 id="projectTitle">
          {draftReady
            ? 'Your email draft is ready.'
            : 'Let’s make your brand hard to ignore.'}
        </h2>
        {draftReady ? (
          <>
            <p role="status">
              Your email app should open with your project details. Review and send the message
              there. If it doesn’t open, email us directly at hello@inlitemedia.in.
            </p>
            <button className="pill" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </>
        ) : (
          <>
            <p>
              Fill in the details to prepare an email to our team. You’ll review and send it from
              your email app.
            </p>
            <form onSubmit={submit}>
              <label>
                Your name
                <input name="name" autoComplete="name" required maxLength={120} pattern=".*\S.*" />
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" maxLength={150} required />
              </label>
              <label>
                Phone / WhatsApp <small>optional</small>
                <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
              </label>
              <label>
                Company or brand <small>optional</small>
                <input name="brand" autoComplete="organization" maxLength={140} />
              </label>
              <fieldset className="wide">
                <legend>What do you need?</legend>
                {services.map(([s]) => (
                  <label key={s}>
                    <input type="checkbox" value={s} name="services" />
                    <span>{s}</span>
                  </label>
                ))}
              </fieldset>
              <label>
                Budget
                <select name="budget">
                  <option value="">Choose a range</option>
                  {[
                    'Under ₹25,000',
                    '₹25,000 – ₹50,000',
                    '₹50,000 – ₹1 lakh',
                    'Above ₹1 lakh',
                    'Let’s discuss',
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                Timeline
                <select name="timeline">
                  <option value="">Choose a timeline</option>
                  {['As soon as possible', 'Within a month', 'In 1–3 months', 'Flexible'].map(
                    (v) => (
                      <option key={v}>{v}</option>
                    ),
                  )}
                </select>
              </label>
              <label className="wide">
                How did you hear about us? <small>optional</small>
                <select name="referredBy">
                  <option value="">Choose one</option>
                  {['Instagram', 'Google', 'LinkedIn', 'Facebook', 'Referral', 'Other'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label className="wide">
                About the project
                <textarea
                  required
                  name="details"
                  maxLength={4000}
                  rows={4}
                  placeholder="What are you working on, and what would a great result look like?"
                />
              </label>
              <div className="wide actions">
                <button className="pill">
                  Prepare email draft
                  <i>
                    <ArrowUpRight />
                  </i>
                </button>
                <a href="mailto:hello@inlitemedia.in">hello@inlitemedia.in</a>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
