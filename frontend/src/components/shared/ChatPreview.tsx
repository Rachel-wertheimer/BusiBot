import { Logo } from '../brand/Logo';

export function ChatPreview() {
  return (
    <div className="chat-window" aria-label="Chat preview">
      <header className="chat-window__header">
        <Logo size="xs" variant="default" className="chat-window__logo" />
      </header>
      <div className="chat-window__body">
        <div className="chat-bubble chat-bubble--bot">
          שלום! איך אפשר לעזור לך היום?
        </div>
        <div className="chat-bubble chat-bubble--user">מה שעות הפעילות?</div>
        <div className="chat-bubble chat-bubble--bot">
          אנחנו זמינים 24/7 — הבוט עונה תמיד!
        </div>
      </div>
      <div className="chat-window__input">
        <input
          className="input input--pill"
          type="text"
          placeholder="הקלידו הודעה..."
          disabled
          aria-label="Message input"
        />
        <button type="button" className="chat-send" aria-label="Send" disabled>
          ➤
        </button>
      </div>
    </div>
  );
}
