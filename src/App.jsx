import './App.css'
import UserProfile from './pages/Profile'

function App() {

  return (
    <>
      <p className="hh">Пользователи:</p>
      <div className="users">
        <UserProfile
          username="qwerty13"
          email="qwerty13@mail.ru"
          avatar="./img/cat.jpg"
          isVerified={true}
        />
        <UserProfile
          username="zxcvb11"
          email="zxcvb11@mail.ru"
          avatar="./img/prof.jpg"
          isVerified={false}
        />

        <UserProfile
          username="zxcvb11"
          email="zxcvb11@mail.ru"
          avatar="./img/1200x900.webp"
          isVerified={true}
        />
      </div>
    </>
  )
}

export default App
