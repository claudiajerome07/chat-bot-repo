import { useState } from 'react';
import { MessageInput as CSMessageInput } from '@chatscope/chat-ui-kit-react';

function MessageInput({ onSend }) {
    const [text, setText] = useState("");

    const handleSend = () => {
        if (text.trim()) {
            onSend(text);
            setText("");
        }
    };

    return (
        <CSMessageInput
            placeholder="Type message here..."
            value={text}
            onChange={val => setText(val)}
            onSend={handleSend}
            attachButton={false}
        />
    );
}

export default MessageInput;
