import {
  ThreadPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  ActionBarPrimitive,
} from '@assistant-ui/react';

const styles = `
  @keyframes typingDot {
    0%, 60%, 100% {
      opacity: 0.3;
      transform: translateY(0);
    }
    30% {
      opacity: 1;
      transform: translateY(-4px);
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .typing-indicator {
    display: flex;
    gap: 4px;
    padding: 4px 0;
  }

  .typing-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--text-secondary);
    animation: typingDot 1.4s infinite ease-in-out;
  }

  .typing-dot:nth-child(1) { animation-delay: 0s; }
  .typing-dot:nth-child(2) { animation-delay: 0.2s; }
  .typing-dot:nth-child(3) { animation-delay: 0.4s; }

  .chat-container {
    height: 100%;
    max-width: 42rem;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .message-row {
    padding: 1.25rem 1rem;
    width: 100%;
    animation: slideUp 0.3s ease-out;
  }

  .message-row.user {
    display: flex;
    justify-content: flex-end;
  }

  .message-row.assistant {
    display: flex;
    justify-content: flex-start;
  }

  .message-content-wrapper {
    max-width: 42rem;
    margin: 0 auto;
    width: 100%;
  }

  .message-content-wrapper.user {
    display: flex;
    justify-content: flex-end;
  }

  .message-content-wrapper.assistant {
    display: flex;
    justify-content: flex-start;
  }

  .message-content {
    color: var(--text-primary);
    font-size: 0.95rem;
    line-height: 1.65;
    word-wrap: break-word;
  }

  .message-bubble {
    background: var(--bg-secondary);
    padding: 0.75rem 1rem;
    border-radius: 18px;
    max-width: 70%;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }

  .message-content.assistant {
    max-width: 100%;
  }

  .action-bar {
    display: flex;
    gap: 0.25rem;
    margin-top: 0.5rem;
    padding-left: 0;
  }

  .action-button {
    background: transparent;
    border: 1px solid transparent;
    border-radius: 6px;
    padding: 0.375rem;
    cursor: pointer;
    font-size: 0.875rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s ease;
  }

  .action-button:hover {
    background-color: var(--hover-bg);
    border-color: var(--border-color);
  }

  .composer-container {
    padding: 1.25rem 1rem;
    background: var(--bg-primary);
    border-top: 1px solid var(--border-color);
  }

  .composer-wrapper {
    max-width: 42rem;
    margin: 0 auto;
    display: flex;
    gap: 0.5rem;
    align-items: flex-end;
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 0.5rem;
    transition: all 0.2s ease;
  }

  .composer-wrapper:focus-within {
    border-color: var(--text-secondary);
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.05);
  }

  .composer-input {
    flex: 1;
    padding: 0.5rem 0.75rem;
    border: none;
    outline: none;
    font-size: 0.95rem;
    font-family: inherit;
    background: transparent;
    color: var(--text-primary);
    resize: none;
    max-height: 200px;
    line-height: 1.5;
  }

  .composer-input::placeholder {
    color: var(--text-secondary);
    opacity: 0.5;
  }

  .send-button {
    padding: 0.5rem 1rem;
    background: var(--accent-color);
    color: white;
    border: none;
    border-radius: 18px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    font-family: inherit;
    transition: all 0.2s ease;
    white-space: nowrap;
    transform: scale(1);
  }

  .send-button:hover:not(:disabled) {
    background: var(--button-hover);
    transform: scale(1.02);
  }

  .send-button:active:not(:disabled) {
    transform: scale(0.98);
  }

  .send-button:disabled {
    background: var(--border-color);
    cursor: not-allowed;
    color: var(--text-secondary);
    opacity: 0.5;
  }

  .thread-viewport {
    flex: 1;
    overflow-y: auto;
    background-color: var(--bg-primary);
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .thread-viewport::-webkit-scrollbar {
    display: none;
  }
`;

const TypingIndicator = () => (
  <div className="typing-indicator">
    <div className="typing-dot" />
    <div className="typing-dot" />
    <div className="typing-dot" />
  </div>
);

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const ThumbsUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
  </svg>
);

const ThumbsDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path>
  </svg>
);

export const ChatInterface = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="chat-container">
        <ThreadPrimitive.Root style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <ThreadPrimitive.Viewport className="thread-viewport">
            <ThreadPrimitive.Messages
              components={{
                UserMessage: () => (
                  <MessagePrimitive.Root>
                    <div className="message-row user">
                      <div className="message-content-wrapper user">
                        <div className="message-bubble">
                          <div className="message-content">
                            <MessagePrimitive.Content />
                          </div>
                        </div>
                      </div>
                    </div>
                  </MessagePrimitive.Root>
                ),
                AssistantMessage: () => (
                  <MessagePrimitive.Root>
                    <div className="message-row assistant">
                      <div className="message-content-wrapper assistant">
                        <div>
                          <div className="message-content assistant">
                            <MessagePrimitive.If hasContent={false}>
                              <TypingIndicator />
                            </MessagePrimitive.If>
                            <MessagePrimitive.If hasContent>
                              <MessagePrimitive.Content />
                            </MessagePrimitive.If>
                          </div>
                          <ActionBarPrimitive.Root
                            hideWhenRunning
                            autohide="not-last"
                            className="action-bar"
                          >
                            <ActionBarPrimitive.Copy className="action-button" title="Copy">
                              <CopyIcon />
                            </ActionBarPrimitive.Copy>
                            <button
                              onClick={() => console.log('Thumbs up')}
                              className="action-button"
                              title="Good response"
                            >
                              <ThumbsUpIcon />
                            </button>
                            <button
                              onClick={() => console.log('Thumbs down')}
                              className="action-button"
                              title="Bad response"
                            >
                              <ThumbsDownIcon />
                            </button>
                          </ActionBarPrimitive.Root>
                        </div>
                      </div>
                    </div>
                  </MessagePrimitive.Root>
                ),
              }}
            />
          </ThreadPrimitive.Viewport>
          <ComposerPrimitive.Root className="composer-container">
            <div className="composer-wrapper">
              <ComposerPrimitive.Input
                placeholder="Send a message..."
                className="composer-input"
              />
              <ComposerPrimitive.Send className="send-button">
                Send
              </ComposerPrimitive.Send>
            </div>
          </ComposerPrimitive.Root>
        </ThreadPrimitive.Root>
      </div>
    </>
  );
};
