
import { useEffect } from 'react'
import { X, Leaf, Heart, ClipboardCheck } from 'lucide-react'

interface ProfileModalProps {
  onClose: () => void
}

function ProfileModal({ onClose }: ProfileModalProps) {

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  return (
    <div
      className="profile-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="profile-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
      >
        {/* Botón cerrar */}
        <button
          type="button"
          className="profile-modal-close"
          onClick={onClose}
          aria-label="Cerrar perfil"
        >
          <X size={21} />
        </button>

        {/* Fotografía profesional */}
        <div className="profile-modal-image-container">
          <img
            src="/Frontal.jpeg"
            alt="Fotografía profesional de Ashley Balbuena"
          />

          <div className="profile-image-badge">
            <span className="profile-status-dot"></span>
            Perfil profesional
          </div>
        </div>

        {/* Información del perfil */}
        <div className="profile-modal-info">

          <span className="profile-modal-label">
            NUTRIAGENDA
          </span>

          <h2 id="profile-title">
            Ashley Balbuena
          </h2>

          <p className="profile-role">
            Nutricionista
          </p>

          {/* Descripción */}
          <div className="profile-description">
            <h3>Sobre mí</h3>

            <p>
              Comprometida con promover hábitos alimenticios
              saludables y acompañar a cada paciente en el
              camino hacia una mejor calidad de vida.
              Mi objetivo es ofrecer una atención cercana,
              personalizada y orientada al bienestar integral.
            </p>
          </div>

          {/* Áreas de enfoque */}
          <div className="profile-focus">

            <div className="profile-focus-item">
              <div className="profile-focus-icon">
                <Leaf size={21} />
              </div>

              <div>
                <strong>Nutrición</strong>
                <small>Alimentación saludable</small>
              </div>
            </div>

            <div className="profile-focus-item">
              <div className="profile-focus-icon">
                <Heart size={21} />
              </div>

              <div>
                <strong>Bienestar</strong>
                <small>Hábitos saludables</small>
              </div>
            </div>

            <div className="profile-focus-item">
              <div className="profile-focus-icon">
                <ClipboardCheck size={21} />
              </div>

              <div>
                <strong>Seguimiento</strong>
                <small>Atención personalizada</small>
              </div>
            </div>

          </div>

          {/* Pie del perfil */}
          <div className="profile-modal-footer">
            <span>
              <Leaf size={15} />
              NutriAgenda
            </span>

            <small>
              Cuidar tu alimentación es cuidar tu vida.
            </small>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ProfileModal
