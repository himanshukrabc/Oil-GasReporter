import { formatDate } from '../utils/format';

export default function ChatMessage({ message }) {
  if (message.role === 'user') {
    return (
      <div className="msg msg-user">
        <p className="bubble">{message.text}</p>
      </div>
    );
  }

  return (
    <div className="msg msg-assistant">
      <p className="answer">{message.text}</p>
      {message.sources.length > 0 && (
        <div className="sources">
          <div className="sources-label">Sources</div>
          <ul>
            {message.sources.map((doc) => (
              <li key={doc.id} className="source">
                <span className="source-title">{doc.title}</span>
                <span className="source-meta">
                  {doc.type} · {doc.source} · {formatDate(doc.updated)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
