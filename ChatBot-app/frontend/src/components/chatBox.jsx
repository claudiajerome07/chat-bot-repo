import { useState } from 'react';
import { MainContainer, ChatContainer, MessageList as CSMessageList, MessageInput, TypingIndicator } from '@chatscope/chat-ui-kit-react';
import MessageList from './MessageList';
import { sendMessageToBackend } from '../services/api';
import './chatBox.css';

const systemMessage = {
    role: "system",
    content: "Explain things like you're talking to a software professional with 2 years of experience."
};

function ChatBox() {
    const [messages, setMessages] = useState([
        { message: "Hello, I'm ChatGPT! Ask me anything!", sender: "ChatGPT", sentTime: "just now" }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async (userMessage) => {
        const newMessage = { message: userMessage, sender: "user", direction: 'outgoing' };
        const updatedMessages = [...messages, newMessage];

        setMessages(updatedMessages);
        setIsTyping(true);

        const apiMessages = updatedMessages.map(msg => ({
            role: msg.sender === "ChatGPT" ? "assistant" : "user",
            content: msg.message
        }));

        const response = await sendMessageToBackend([systemMessage, ...apiMessages]);

        setMessages([...updatedMessages, {
            message: response,
            sender: "ChatGPT"
        }]);

        setIsTyping(false);
    };

    return (
        <div className="chat-box-wrapper">
            <MainContainer>
                <ChatContainer>
                    <CSMessageList typingIndicator={isTyping ? <TypingIndicator content="ChatGPT is typing" /> : null}>
                        <MessageList messages={messages} />
                    </CSMessageList>
                    <MessageInput onSend={handleSend} />
                </ChatContainer>
            </MainContainer>
        </div>
    );
}

export default ChatBox;
