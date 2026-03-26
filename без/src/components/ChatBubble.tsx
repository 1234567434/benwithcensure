interface Props {
  message: string;
  isUser: boolean;
}

export default function ChatBubble({ message, isUser }: Props) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slideUp`}>
      <div
        className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm shadow-sm ${
          isUser
            ? 'bg-green-500 text-white rounded-br-md'
            : 'bg-gray-100 text-gray-800 rounded-bl-md border border-gray-200'
        }`}
      >
        {!isUser && <span className="text-xs font-bold text-green-700 block mb-0.5">Бен 🐶</span>}
        <p className={`font-medium ${!isUser ? 'text-lg' : ''}`}>{message}</p>
      </div>
    </div>
  );
}
