import { Message } from '@chatscope/chat-ui-kit-react';

function MessageList({ messages }) {
    return (
        <>
            {messages.map((msg, index) => (
                <Message key={index} model={msg} />
            ))}
        </>
    );
}

export default MessageList;
