import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { welcomeMessage, quickQuestions, getBotReply, consentQuestion, contactLinks } from '../data/chatbotData.js';
import { addData, createId } from '../utils/storage.js';
import { isValidEmail } from '../utils/validation.js';
import { CONSENT_TEXT } from '../config.js';
import '../styles/floating.css';

const noLead = { step: 'idle', data: {} };

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 1, sender: 'bot', text: welcomeMessage, links: [] }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lead, setLead] = useState(noLead); 
  const messagesRef = useRef(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  function addUserMessage(text) {
    setMessages((previous) => [...previous, { id: nextId.current++, sender: 'user', text, links: [] }]);
  }

  function botReply(text, extra = {}) {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { id: nextId.current++, sender: 'bot', text, links: [], ...extra },
      ]);
      setIsTyping(false);
    }, 500);
  }

  function startLead() {
    setLead({ step: 'consent', data: {} });
    botReply(consentQuestion, { actions: ['I agree', 'No thanks'] });
  }

  function finishLead(text, extra) {
    setLead(noLead);
    botReply(text, extra);
  }

  function handleLeadAnswer(answer) {
    const lower = answer.toLowerCase();

    if (lower === 'cancel') {
      finishLead('Enquiry cancelled. Nothing was saved.');
      return;
    }

    if (lead.step === 'consent') {
      if (lower === 'i agree') {
        setLead({ step: 'name', data: {} });
        botReply('Thank you. What is your name?');
      } else {
        finishLead('No problem. Nothing was saved. You can keep browsing or ask me anything else.');
      }
      return;
    }

    if (lead.step === 'name') {
      if (answer.length < 2) {
        botReply('Please enter your name so we know who to contact.');
        return;
      }
      setLead({ step: 'email', data: { name: answer } });
      botReply(`Thanks, ${answer}. What is your email address?`);
      return;
    }

    if (lead.step === 'email') {
      if (!isValidEmail(answer)) {
        botReply('That email address does not look right. Please try again.');
        return;
      }
      setLead({ step: 'message', data: { ...lead.data, email: answer } });
      botReply('What would you like to ask or discuss?');
      return;
    }

    if (lead.step === 'message') {
      if (answer.length < 5) {
        botReply('Please write a little more detail so our team can help.');
        return;
      }
      const enquiry = {
        id: createId(),
        name: lead.data.name,
        email: lead.data.email,
        phone: '',
        company: '',
        interest: '',
        message: answer,
        source: 'Chatbot',
        status: 'New',
        consentGiven: true,
        consentText: CONSENT_TEXT,
        submittedAt: new Date().toISOString(),
      };
      if (addData('enquiries', enquiry) !== null) {
        finishLead(
          `Thank you, ${lead.data.name}. Your enquiry is saved in this demo. For a faster reply you can also message us on WhatsApp.`,
          { links: contactLinks }
        );
      } else {
        finishLead('Sorry, I could not save your enquiry in this browser. Please use the Contact page.', {
          links: [contactLinks[0]],
        });
      }
    }
  }

  function sendMessage(rawText) {
    const text = rawText.trim();
    if (text === '') {
      return;
    }
    addUserMessage(text);
    setInput('');

    if (lead.step !== 'idle') {
      handleLeadAnswer(text);
      return;
    }
    if (/enquir/i.test(text)) {
      startLead();
      return;
    }
    const reply = getBotReply(text);
    botReply(reply.text, { links: reply.links });
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      {isOpen && (
        <section className="chat-window" role="dialog" aria-label="Ventrix chat assistant">
          <div className="chat-header">
            <div>
              <strong>Ventrix Assistant</strong>
              <span>Automated replies (not a person)</span>
            </div>
            <button className="icon-btn" onClick={() => setIsOpen(false)} aria-label="Close chat">
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="chat-messages" ref={messagesRef} aria-live="polite">
            {messages.map((message, index) => {
              const isLastMessage = index === messages.length - 1;
              return (
                <div key={message.id} className={`chat-message chat-${message.sender}`}>
                  <span>{message.text}</span>

                  {message.links && message.links.length > 0 && (
                    <div className="chat-links">
                      {message.links.map((link) =>
                        link.to ? (
                          <Link key={link.label} to={link.to} className="chat-link" onClick={() => setIsOpen(false)}>
                            {link.label}
                          </Link>
                        ) : (
                          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="chat-link">
                            {link.label}
                          </a>
                        )
                      )}
                    </div>
                  )}

                  {isLastMessage && lead.step === 'consent' && message.actions && (
                    <div className="chat-links">
                      {message.actions.map((label) => (
                        <button key={label} type="button" className="chat-link" onClick={() => sendMessage(label)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {isTyping && <div className="chat-message chat-bot chat-typing">Typing...</div>}
          </div>

          <div className="chat-quick">
            {quickQuestions.map((question) => (
              <button key={question} type="button" onClick={() => sendMessage(question)}>
                {question}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <label htmlFor="chat-input" className="sr-only">Type your message</label>
            <input
              id="chat-input"
              type="text"
              placeholder={lead.step === 'idle' ? 'Type your question...' : 'Type your answer (or "cancel")'}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="chat-send" aria-label="Send message">
              <Icon name="send" size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        className="chatbot-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={isOpen}
      >
        <Icon name={isOpen ? 'close' : 'cpu'} size={26} />
      </button>
    </>
  );
}

export default Chatbot;
