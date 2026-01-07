import { useState } from 'react';

const ChatInput = ({ onSendMessage, disabled }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-2xl px-4 py-3 shadow-lg shadow-black/20 focus-within:border-neutral-700 focus-within:shadow-xl focus-within:shadow-black/30 transition-all">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a link or message..."
          disabled={disabled}
          className="flex-1 bg-transparent text-white placeholder-neutral-500 focus:outline-none text-base disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="px-5 py-2 bg-white text-neutral-900 font-medium rounded-xl hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatInput;
