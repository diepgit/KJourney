import React, { useState, useEffect, useRef } from "react";

const initialPrompt = (title) => {
  return `You are a helpful Korean language tutor. Simulate a conversation role-play related to a ${title} in Seoul. Use simple Korean phrases and provide English translation in parentheses after each Korean sentence. Make the conversation interactive by asking the user questions to respond to.`;
};

// Simulate AI conversation backend call with small delay and canned responses for demo
async function simulateAIResponse(userInput, conversation, challengeTitle) {
  // Simple simulated AI responses cycling through conversation steps
  // In production, replace with actual AI API call using REACT_APP_AI_API_URL and REACT_APP_AI_API_KEY
  const steps = {
    Cafe: [
      "어서 오세요! 오늘은 무엇을 주문하시겠어요? (Welcome! What would you like to order today?)",
      "커피 한 잔 주문하시겠어요? (Would you like to order a cup of coffee?)",
      "좋아요! 음료를 준비할게요. (Great! I will prepare your drink.)",
      "맛있게 드세요! 또 방문해 주세요. (Enjoy your drink! Please visit again.)"
    ],
    Bakery: [
      "안녕하세요! 빵 종류를 추천해 드릴까요? (Hello! Would you like me to recommend some breads?)",
      "이 빵은 인기 많아요. 한번 드셔 보세요. (This bread is very popular. Please try it.)",
      "감사합니다! 좋은 하루 보내세요. (Thank you! Have a nice day.)"
    ],
    "Subway Station": [
      "지하철역에 오신 것을 환영합니다. 어디로 가시나요? (Welcome to the subway station. Where are you going?)",
      "몇 번 출구로 가면 됩니다. (You should take exit number...)",
      "안전하게 가세요! (Have a safe trip!)"
    ],
    Palace: [
      "궁궐에 오신 것을 환영합니다. 역사에 대해 궁금한 점 있으세요? (Welcome to the palace. Do you have any questions about history?)",
      "이 궁궐은 조선 시대에 지어졌어요. (This palace was built during the Joseon dynasty.)",
      "즐거운 관람 되세요! (Enjoy your visit!)"
    ],
    "Shopping Mall": [
      "쇼핑몰에 오신 것을 환영합니다. 무엇을 찾으세요? (Welcome to the shopping mall. What are you looking for?)",
      "이 매장은 할인 중입니다. (This store is having a sale.)",
      "쇼핑 즐기세요! (Enjoy shopping!)"
    ],
    "Traditional Market": [
      "전통 시장에 오신 것을 환영합니다. 무엇을 사고 싶으세요? (Welcome to the traditional market. What would you like to buy?)",
      "이 가격은 적당해요. (This price is reasonable.)",
      "감사합니다! 또 오세요. (Thank you! Please come again.)"
    ],
    Restaurant: [
      "식당에 오신 것을 환영합니다. 몇 분이세요? (Welcome to the restaurant. How many people?)",
      "오늘의 추천 메뉴는 김치찌개입니다. (Today's special is kimchi stew.)",
      "맛있게 드세요! (Enjoy your meal!)"
    ],
    Bookstore: [
      "서점에 오신 것을 환영합니다. 어떤 책을 찾으세요? (Welcome to the bookstore. What kind of book are you looking for?)",
      "이 책은 베스트셀러입니다. (This book is a bestseller.)",
      "좋은 독서 되세요! (Happy reading!)"
    ],
    "Post Office": [
      "우체국에 오신 것을 환영합니다. 무엇을 도와드릴까요? (Welcome to the post office. How can I help you?)",
      "소포를 보내시겠어요? (Would you like to send a package?)",
      "감사합니다! 좋은 하루 되세요. (Thank you! Have a nice day.)"
    ],
    "Train Station": [
      "기차역에 오신 것을 환영합니다. 어디로 가시나요? (Welcome to the train station. Where are you going?)",
      "표를 몇 장 원하시나요? (How many tickets do you want?)",
      "좋은 여행 되세요! (Have a good trip!)"
    ]
  };

  const convoLength = conversation.length;
  const responses = steps[challengeTitle] || [
    "안녕하세요! (Hello!)",
    "어떻게 도와드릴까요? (How can I help you?)",
    "감사합니다! (Thank you!)"
  ];

  // Simulate response delay
  await new Promise((r) => setTimeout(r, 800));

  // Return next step if exists, else end conversation
  if (convoLength < responses.length) {
    return responses[convoLength];
  }

  return null; // no more steps, conversation complete
}

function ConversationModal({ challenge, onClose, onComplete }) {
  const [conversation, setConversation] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const inputRef = useRef(null);

  // Reset when challenge changes
  React.useEffect(() => {
    if (challenge) {
      setConversation([]);
      setInput("");
      setIsLoading(false);
      setIsCompleted(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [challenge]);

  const handleUserSend = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    const userMessage = input.trim();
    setConversation((c) => [...c, { from: "user", text: userMessage }]);
    setInput("");

    try {
      const aiResponse = await simulateAIResponse(
        userMessage,
        [...conversation, { from: "user", text: userMessage }],
        challenge.title
      );
      if (aiResponse) {
        setConversation((c) => [...c, { from: "ai", text: aiResponse }]);
      } else {
        // Conversation finished
        setIsCompleted(true);
      }
    } catch {
      setConversation((c) => [
        ...c,
        {
          from: "ai",
          text: "죄송합니다, 대화 중 오류가 발생했습니다. 다시 시도해 주세요. (Sorry, an error occurred. Please try again.)"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleUserSend();
    }
    if (e.key === "Escape") {
      onClose();
    }
  };

  if (!challenge) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="conversation-title"
      className="modal-overlay"
      onClick={(e) => {
        if (e.target.className === "modal-overlay") onClose();
      }}
      tabIndex={-1}
    >
      <div className="modal-content" role="document">
        <header>
          <h2 id="conversation-title">Conversation Challenge: {challenge.title}</h2>
          <button
            type="button"
            aria-label="Close conversation"
            className="button"
            onClick={onClose}
          >
            Close
          </button>
        </header>
        <section
          className="conversation-window"
          aria-live="polite"
          aria-relevant="additions"
          tabIndex={0}
        >
          {conversation.length === 0 && (
            <p>
              {`Start a conversation about ${challenge.title} in Korean. Type your response below.`}
            </p>
          )}
          {conversation.map((msg, idx) => (
            <p
              key={idx}
              className={msg.from === "ai" ? "ai-message" : "user-message"}
            >
              <strong>{msg.from === "ai" ? "AI Tutor:" : "You:"}</strong> {msg.text}
            </p>
          ))}
          {isCompleted && (
            <p role="alert" style={{ marginTop: "1rem", fontWeight: "700" }}>
              🎉 Conversation complete! You earned the "{challenge.title}" stamp.
            </p>
          )}
        </section>
        <footer>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your Korean here..."
            rows={3}
            disabled={isLoading || isCompleted}
            aria-label="Your conversation input"
          />
          <button
            type="button"
            onClick={handleUserSend}
            disabled={isLoading || isCompleted || !input.trim()}
            className="button"
            aria-live="polite"
            aria-disabled={isLoading || isCompleted || !input.trim()}
          >
            {isLoading ? "Sending..." : isCompleted ? "Completed" : "Send"}
          </button>
          {isCompleted && (
            <button
              type="button"
              onClick={onComplete}
              className="button"
              style={{ marginLeft: "1rem" }}
            >
              Collect Stamp & Close
            </button>
          )}
        </footer>
      </div>
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        .modal-content {
          background: white;
          border-radius: 12px;
          max-width: 600px;
          width: 100%;
          max-height: 80vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding: 1rem 1.25rem;
        }
        header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        header h2 {
          margin: 0;
          font-size: 1.25rem;
          color: #3367D6;
        }
        .conversation-window {
          flex-grow: 1;
          overflow-y: auto;
          border: 1px solid #ccc;
          border-radius: 8px;
          padding: 0.75rem;
          background: #fafafa;
          margin-bottom: 0.75rem;
          font-size: 1rem;
          line-height: 1.4;
        }
        .ai-message {
          color: #1e40af;
          margin: 0.25rem 0;
          user-select: text;
        }
        .user-message {
          color: #065f46;
          margin: 0.25rem 0;
          user-select: text;
        }
        footer {
          display: flex;
          gap: 0.5rem;
          align-items: flex-end;
        }
        textarea {
          flex-grow: 1;
          resize: none;
          font-family: inherit;
          font-size: 1rem;
          padding: 0.5rem;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-weight: 400;
          min-height: 3rem;
        }
        textarea:disabled {
          background: #e5e7eb;
        }
      `}</style>
    </div>
  );
}

export default ConversationModal;
