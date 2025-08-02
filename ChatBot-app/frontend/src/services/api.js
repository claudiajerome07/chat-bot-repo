export async function sendMessageToBackend(messages) {
    try {
        const response = await fetch('http://localhost:5000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messages }),
        });

        const data = await response.json();
        return data.reply;
    } catch (err) {
        console.error("Error communicating with backend:", err);
        return "Oops! Something went wrong.";
    }
}
