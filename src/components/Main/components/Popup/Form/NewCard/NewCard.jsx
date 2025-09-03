import { useState, useContext, useRef } from 'react'; 
import CardContext from '../../../../../../contexts/CardContext';
function NewCard() {
     const { handleAddPlaceSubmit } = useContext(CardContext)
     const [cardTitle, setCardTitle] = useState('');
     const [cardLink, setCardLink] = useState('');
     const nameInput = useRef()
     const urlInput = useRef()
     function handleTitleChange(e) {
       setCardTitle(e.target.value)
     }
     function handleLinkChange(e) {
      setCardLink(e.target.value)
     }
  function handleSubmit(event) {
    event.preventDefault()
    handleAddPlaceSubmit({name: nameInput.current.value, link: urlInput.current.value})
  }
    return (
         <form className="popup__form popup__form_add" name="addForm" noValidate onSubmit={handleSubmit}>
              <fieldset className="popup__form-fieldset">
                <div className="popup__form-group">
                  <input
                  ref={nameInput}
                    type="text"
                    id="title"
                    placeholder="Titulo"
                    name="title"
                    className="popup__form-input popup__form-input_number_one"
                    minLength="2"
                    maxLength="30"
                    value={cardTitle}
                    onChange={handleTitleChange}
                    required
                  />
                  <span className="title-error input-error_active"></span>
                </div>
                <div className="popup__form-group">
                  <input
                  ref={urlInput}
                    type="url"
                    id="url"
                    placeholder="Enlace de la imagen"
                    name="url"
                    className="popup__form-input popup__form-input_number_two"
                    value={cardLink}
                    onChange={handleLinkChange}
                    required
                  />
                  <span className="url-error input-error_active"></span>
                </div>
              </fieldset>
              <button
                type="submit"
                className="popup__form-button popup__form-button_inactive"
                
              >
                Crear
              </button>
            </form>
    )
}

export default NewCard