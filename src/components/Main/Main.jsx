
import React from "react"
import EditButton from "../../images/EditButton.png"
import AddButton from "../../images/AddButton.png"
import editAvtar from "../../images/editAvtar.png"
import Popup from "./components/Popup/Popup"
import EditProfile from "./components/Popup/Form/EditProfile/EditProfile"
import EditAvatar from "./components/Popup/Form/EditAvatar/EditAvatar"
import NewCard from "./components/Popup/Form/NewCard/NewCard"
import Card from "./components/Card/Card"
import CurrentUserContext from "../../contexts/CurrentUserContext.js"





function Main(props) {
    

     const userContext = React.useContext(CurrentUserContext);
     const { currentUser } = userContext;



    const newCardPopup = {title: 'Nuevo Lugar', children: <NewCard />}
    const newEditProfilePopup = {title: 'Nuevo Nombre', children: <EditProfile/>}
    const newEditAvatarPopup = {title: 'Nuevo Avatar', children: <EditAvatar/>}

     function handleOpenPopup(popup) {
       props.onOpenPopup(popup)
     }

     function handleClosePopup() {
         props.onClosePopup()
     }


    function handleCardLike(card) {
      props.onCardLike(card)
    }

    function handleCardDelete(card) {
      props.onCardDelete(card)
    }

    
    return (
          <main className="content">
                  <section className="profile content__profile">
                    <div className="profile__avatar" style={{backgroundImage: `url(${currentUser.avatar})`}}>
                      <div className="profile__avatar-container-button">
                        <img
                          src={editAvtar}
                          alt="Boton de edicion del avatar"
                          className="profile__avatar-button"
                          onClick={() => handleOpenPopup(newEditAvatarPopup)}
                        />
                      </div>
                    </div>
                    <div className="profile__info">
                      <div className="profile__info-container">
                        <h1 className="profile__name">{currentUser.name}</h1>
                        <img
                          src={EditButton}
                          alt="Boton para editar el perfil"
                          className="profile__edit-button"
                          onClick={() => handleOpenPopup(newEditProfilePopup)}
                        />
                      </div>
                      <p className="profile__occupation">{currentUser.about}</p>
                    </div>
          
                    <img
                      className="profile__add-button"
                      src={AddButton}
                      alt="Boton para añadir"
                      onClick={() => handleOpenPopup(newCardPopup)}
                    />
                  </section>
                  
                  <section className="elements content__elements">
    {props.cards.map((card) => (
      <Card key={card._id} card={card} handleOpenPopup={handleOpenPopup} onCardLike={handleCardLike} onCardDelete={handleCardDelete}/>
    ))}
  </section>
                  {props.popup && (
        <Popup onClose={() => handleClosePopup()} title={props.popup.title}>
          {props.popup.children}
        </Popup>
      )}
                </main>
    )
}

export default Main