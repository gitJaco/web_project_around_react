
import { useState } from "react"
import { useEffect } from "react"
import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'
import CurrentUserContext from "../contexts/CurrentUserContext"
import { api } from "../utils/api.js"
import CardContext from "../contexts/CardContext.js"


function App() {
  const [currentUser, setCurrentUser] = useState({})
  const [popup, setPopup] = useState(null);

  const [cards, setCards] = useState([]);

  useEffect(() => {
      (async () => {
        await api.getInitialCards().then((data) => {
          setCards(data);
        });
      })();
    }, []);

    async function handleCardLike(card) {
          const isLiked = card.isLiked; 
          if (isLiked) {
              await api.dislikeCard(card._id).then((newCard) => {
            console.log(newCard)
            setCards((state) => state.map((currentCard) => currentCard._id === card._id ? newCard : currentCard))
          })
          } else {
            await api.likeCard(card._id).then((newCard) => {
            console.log(newCard)
            setCards((state) => state.map((currentCard) => currentCard._id === card._id ? newCard : currentCard))
          })
          }
    
        }

      async function handleCardDelete(card) {
             await api.deleteCard(card._id).then(() => {
               setCards((state) => state.filter((currentCard) => currentCard._id !== card._id))
             })
          }

  function handleOpenPopup(popup) {
      setPopup(popup)
    }

    function handleClosePopup() {
        setPopup(null)
    }

  useEffect(() => {
    (async () => {
      await api.getUserInfo().then((data) => {
        setCurrentUser(data);
      });
    })();
  }, []);

  const handleUpdateUser = (data) => {
    (async () => {
      await api.patchUserInfo(data).then((newData) => {
        setCurrentUser(newData)
        handleClosePopup()
      })
    })();
  }

  const handleUpdateAvatar = (data) => {
    (async () => {
      await api.patchAvatar(data).then((newData) => {
        console.log(newData)
        setCurrentUser(newData)
        handleClosePopup()
      })
    })();
  }

  const handleAddPlaceSubmit = (data) => {
    (async () => {
      await api.postCard(data).then((newData) => {
        console.log(newData)
        setCards([newData, ...cards])
        handleClosePopup()
      })
    })();
  }

  return ( 
    
      <div className="page">
      <CurrentUserContext.Provider value={{currentUser, handleUpdateUser, handleUpdateAvatar}}>
        <CardContext.Provider value={{handleAddPlaceSubmit}}>
      <Header></Header>
      <Main onOpenPopup={handleOpenPopup}
    onClosePopup={handleClosePopup}
    popup={popup} cards={cards} onCardLike={handleCardLike} onCardDelete={handleCardDelete}></Main>
      <Footer></Footer>
      </CardContext.Provider>
      </CurrentUserContext.Provider>
    </div>
  
  )
}

export default App
