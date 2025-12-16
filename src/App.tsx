import { useLocalRuntime, AssistantRuntimeProvider } from '@assistant-ui/react';
import { ChatInterface } from './components/ChatInterface';
import { createFastAPIChatAdapter } from './lib/runtime';
import './App.css';

function App() {
  // Create the runtime with our FastAPI adapter
  const runtime = useLocalRuntime(createFastAPIChatAdapter());

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="app">
        <header className="app-header">
          <h1>Chat Assistant</h1>
        </header>
        <main className="app-main">
          <ChatInterface />
        </main>
      </div>
    </AssistantRuntimeProvider>
  );
}

export default App;
