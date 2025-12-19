import styles from './Profile.module.css'

function UserProfile({ avatar, username, email, isVerified }) {
    return (
        <div className={styles.user}>
      <div className="user-profile">
        <img className={styles.imgs} src={avatar} alt={username} />
        <h3>{username}</h3>
        <p className="email">{email} </p>
        {isVerified ? (
          <button>✅</button>
        ) : (
          <p style={{ color: "red" }}>Не подтвержден</p>
        )}
      </div>
      </div>
    );
  }

  export default UserProfile