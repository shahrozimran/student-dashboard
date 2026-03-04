import React, { useState, useRef, useEffect } from "react";
import { Subject } from "../App";

type Props = {
  subjects: Subject[];
};

const Chatbot = ({ subjects }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello Shahroz! I'm your Student Dashboard Assistant. How can I help you manage your studies today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    // --- Dynamic Context Injection ---
    const subjectsSummary = subjects.length > 0 
      ? subjects.map(s => `${s.name} (${s.creditHours} Credits, Grade: ${s.grade || 'Pending'})`).join(", ")
      : "No academic subjects have been added to the dashboard yet.";

    const systemContext = `
      You are a professional AI Academic Assistant integrated into the "Student Dashboard" application.
      
      APP CAPABILITIES:
      1. Subject Tracking: Users manage their courses and credit hours here.
      2. Grade Prediction: Users can calculate potential outcomes using custom weightage for assignments, mids, and finals.
      3. Performance Analytics: The app visualizes grade distribution and credit loads using interactive charts.
      4. SGPA Calculation: The system tracks Semester GPA based on weighted credit hours.

      USER CONTEXT:
      - Primary User: Shahroz.
      - Current Data: ${subjectsSummary}.
      - Academic Scale: A, A-, B+, B, B-, C+, C, C-, D+, D, D-, F.

      INSTRUCTIONS:
      - Provide helpful, data-driven academic support based on the subjects provided.
      - If asked about how the app works, explain the features mentioned above.
      - Maintain a professional, encouraging, and intelligent persona. 
      - Do not mention specific universities unless the user brings them up first.
    `;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const API_KEY = process.env.REACT_APP_OPENAI_KEY;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemContext },
            { role: "user", content: input }
          ],
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const botResponse = data.choices[0].message.content;
      setMessages((prev) => [...prev, { text: botResponse, sender: "bot" }]);

    } catch (error: any) {
      console.error("Chatbot Error:", error.message);
      setMessages((prev) => [...prev, { text: "Connection Error: " + error.message, sender: "bot" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {!isOpen && (
        <div style={styles.chatIcon} onClick={() => setIsOpen(true)}>
          <span style={{ fontSize: "24px" }}>💬</span>
        </div>
      )}

      {isOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.chatHeader}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={styles.onlineStatus}></div>
              <span>Academic Assistant</span>
            </div>
            <button style={styles.closeBtn} onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div style={styles.messageArea} ref={scrollRef}>
            {messages.map((msg, i) => (
              <div key={i} style={msg.sender === "bot" ? styles.botMsg : styles.userMsg}>
                {msg.text}
              </div>
            ))}
            {isLoading && <div style={styles.loadingBubble}>Processing dashboard data...</div>}
          </div>

          <div style={styles.inputArea}>
            <input 
              style={styles.input} 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your progress..."
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button style={styles.sendBtn} onClick={handleSend} disabled={isLoading}>
              {isLoading ? "..." : "➤"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { position: "fixed", bottom: "30px", right: "30px", zIndex: 9999, fontFamily: "'Inter', sans-serif" },
  chatIcon: { width: "60px", height: "60px", backgroundColor: "#C5B4A3", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", cursor: "pointer", boxShadow: "0 8px 24px rgba(197, 180, 163, 0.4)", color: "white" },
  chatWindow: { width: "380px", height: "500px", backgroundColor: "#FFFFFF", borderRadius: "20px", display: "flex", flexDirection: "column", boxShadow: "0 12px 40px rgba(0,0,0,0.15)", overflow: "hidden", border: "1px solid #EAEAEA" },
  chatHeader: { padding: "20px", backgroundColor: "#C5B4A3", color: "white", fontWeight: "600", display: "flex", justifyContent: "space-between", alignItems: "center" },
  onlineStatus: { width: "8px", height: "8px", backgroundColor: "#4CAF50", borderRadius: "50%", border: "2px solid white" },
  closeBtn: { background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer" },
  messageArea: { flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px", backgroundColor: "#FDFCFB" },
  botMsg: { alignSelf: "flex-start", backgroundColor: "#F0EAE4", color: "#4B3F2F", padding: "12px 16px", borderRadius: "15px 15px 15px 0px", fontSize: "14px", lineHeight: "1.5", maxWidth: "85%" },
  userMsg: { alignSelf: "flex-end", backgroundColor: "#C5B4A3", color: "white", padding: "12px 16px", borderRadius: "15px 15px 0px 15px", fontSize: "14px", lineHeight: "1.5", maxWidth: "85%" },
  loadingBubble: { fontSize: "12px", color: "#AAA", fontStyle: "italic" },
  inputArea: { padding: "15px 20px", borderTop: "1px solid #F0F0F0", display: "flex", gap: "10px" },
  input: { flex: 1, border: "1px solid #EEE", borderRadius: "25px", padding: "10px 18px", outline: "none", fontSize: "14px" },
  sendBtn: { border: "none", background: "none", fontSize: "20px", color: "#C5B4A3", cursor: "pointer" }
};

export default Chatbot;