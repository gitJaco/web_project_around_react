import { useState, useContext } from 'react'; 
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext.js"

function EditProfile() {
  const userContext = useContext(CurrentUserContext)
  const { currentUser, handleUpdateUser } = userContext;
      const [name, setName] = useState(currentUser.name);
      const [description, setDescription] = useState(currentUser.about);

      const handleNameChange = (event) => {
        setName(event.target.value)
      }

      const handleDescriptionChange = (event) => {
        setDescription(event.target.value)
      }

      const handleSubmit = (event) => {
        event.preventDefault();
        console.log('click')
        handleUpdateUser({name, about: description})
      }
    return (
        <form  onSubmit={handleSubmit}
              className="popup__form popup__form_edit"
              name="editForm"
              noValidate
            >
              <fieldset className="popup__form-fieldset">
                <div className="popup__form-group">
                  <input
                    type="text"
                    id="name"
                    placeholder="Nombre"
                    name="name"
                    className="popup__form-input popup__form-input_number_one"
                    minLength="2"
                    maxLength="40"
                    required
                    value={name}
                    onChange={handleNameChange}
                  />
                  <span className="name-error input-error_active"></span>
                </div>
                <div className="popup__form-group">
                  <input
                    type="text"
                    id="about"
                    placeholder="Acerca de mí"
                    name="about"
                    className="popup__form-input popup__form-input_number_two"
                    minLength="2"
                    maxLength="200"
                    required
                    value={description}
                    onChange={handleDescriptionChange}
                  />
                  <span className="about-error input-error_active"></span>
                </div>
              </fieldset>
              <button
                type="submit"
                className="popup__form-button popup__form-button_inactive"
                name="btn"
                
              >
                Guardar
              </button>
            </form>
    )
}

export default EditProfile