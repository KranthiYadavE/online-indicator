// One user: avatar with a status dot, name, and "Online"/"Offline".
export default function UserRow({ user, isOnline, isMe }) {
  const status = isOnline ? "online" : "offline";

  return (
    <li className="user-row">
      <div className="avatar">
        {user.name.charAt(0).toUpperCase()}
        <span className={`dot dot--${status}`} aria-hidden="true" />
      </div>
      <div className="user-info">
        <span className="user-name">
          {user.name}
          {isMe && <span className="you-tag">you</span>}
        </span>
        <span className={`user-status user-status--${status}`}>
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
    </li>
  );
}
