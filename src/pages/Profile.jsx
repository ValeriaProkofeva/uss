import styles from './Profile.module.css'

function UserProfile({ avatar, username, email, isVerified }) {
    return (
        <div className={styles.user}>
      <div className="user-profile">
        <img className={styles.imgs} src={avatar} alt={username} />
        <div className={styles.username}>
           <h3>{username}</h3>
        {isVerified ? (
          <p>✅</p>
        ) : (
          <p style={{ color: "red" }}>(Не подтвержден)</p>
        )}  </div>
        <p className="email">{email} </p>
        
      </div>
      </div>
    );
  }

  export default UserProfile