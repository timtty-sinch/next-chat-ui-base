import { ChatModelAdapter } from '@assistant-ui/react';
import { getSessionId } from './session';
import { FastAPIMessage, FastAPIResponse } from './types';

const FASTAPI_BASE_URL = 'http://192.168.50.220:8000';

export const createFastAPIChatAdapter = (): ChatModelAdapter => {
  return {
    async run({ messages, abortSignal }) {
      // Get the last message (user's latest input)
      const lastMessage = messages[messages.length - 1];

      // Extract text content from assistant-ui message format
      const userMessage = lastMessage.content
        .filter((c: any) => c.type === 'text')
        .map((c: any) => c.text)
        .join(' ');

      // Get or generate session ID
      const sessionId = getSessionId();

      // Prepare FastAPI request
      const requestBody: FastAPIMessage = {
        message: userMessage,
        session_id: sessionId,
      };

      try {
        // Make API call to FastAPI backend
        const response = await fetch(`${FASTAPI_BASE_URL}/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
          signal: abortSignal, // Enable request cancellation
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: FastAPIResponse = await response.json();

        // Update session ID if backend returns a new one
        if (data.session_id) {
          localStorage.setItem('chat_session_id', data.session_id);
        }

        // Return in assistant-ui format
        return {
          content: [
            {
              type: 'text',
              text: data.message,
            },
          ],
        };
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          throw error; // Re-throw abort errors
        }

        // Return error message to user
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error instanceof Error ? error.message : 'Failed to connect to chat backend'}`,
            },
          ],
        };
      }
    },
  };
};
