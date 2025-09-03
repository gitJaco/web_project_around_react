import { useState, useContext } from "react"
import { useRef } from "react"
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext.js"
function EditAvatar() {
  const { currentUser, handleUpdateAvatar } = useContext(CurrentUserContext);
  const [avatar, setAvatar] = useState(currentUser.avatar)

  const avatarInput = useRef()

  function handleAvatarChange(e) {
    setAvatar(e.target.value)
  }

  function handleSubmit(e) {
    e.preventDefault()
    handleUpdateAvatar({
      avatar: avatarInput.current.value
    })

  }
    return (
       <form  onSubmit={handleSubmit}
              className="popup__form popup__form_avatar"
              name="avatarForm"
              noValidate
            >
              <div className="popup__form-group">
                <input
                  ref={avatarInput}
                  className="popup__form-input"
                  type="url"
                  id="avatar"
                  name="avatar"
                  placeholder="Enlace de la imagen"
                  value={avatar}
                  onChange={handleAvatarChange}
                />
                <span className="avatar-error input-error_active"></span>
              </div>
              <button
                type="submit"
                className="popup__form-button popup__form-button_inactive"
                
              >
                Guardar
              </button>
            </form>
    )
}

export default EditAvatar