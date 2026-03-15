import React, { useState, useRef, useEffect } from "react";
import "./AddCandidateForm.css";

interface AddCandidateFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AddCandidateForm: React.FC<AddCandidateFormProps> = ({
  onClose,
  onSuccess,
}) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [education, setEducation] = useState("");
  const [workExperience, setWorkExperience] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [educationSuggestions, setEducationSuggestions] = useState<string[]>(
    [],
  );
  const [workExperienceSuggestions, setWorkExperienceSuggestions] = useState<
    string[]
  >([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("http://localhost:3010/candidates/suggestions")
      .then((res) => res.json())
      .then((data) => {
        setEducationSuggestions(data.education || []);
        setWorkExperienceSuggestions(data.workExperience || []);
      })
      .catch(() => {});
  }, []);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = "El nombre es obligatorio.";
    if (!lastName.trim()) newErrors.lastName = "El apellido es obligatorio.";
    if (!email.trim()) {
      newErrors.email = "El email es obligatorio.";
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = "El formato del email no es válido.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setEducation("");
    setWorkExperience("");
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!validate()) return;

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("firstName", firstName.trim());
      formData.append("lastName", lastName.trim());
      formData.append("email", email.trim());
      if (phone.trim()) formData.append("phone", phone.trim());
      if (address.trim()) formData.append("address", address.trim());
      if (education.trim()) formData.append("education", education.trim());
      if (workExperience.trim())
        formData.append("workExperience", workExperience.trim());
      if (cvFile) formData.append("cv", cvFile);

      const response = await fetch("http://localhost:3010/candidates", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSuccessMsg("Candidato añadido exitosamente");
        resetForm();
        setTimeout(() => {
          onSuccess();
        }, 1500);
      } else {
        const data = await response.json();
        setErrorMsg(data.error || "Error al añadir el candidato.");
      }
    } catch {
      setErrorMsg("No se pudo conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setCvFile(file);
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <h2>Añadir Candidato</h2>

        {successMsg && <div className="form-message-success">{successMsg}</div>}
        {errorMsg && <div className="form-message-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="firstName">
              Nombre <span className="required">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Nombre"
            />
            {errors.firstName && (
              <span className="field-error">{errors.firstName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">
              Apellido <span className="required">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Apellido"
            />
            {errors.lastName && (
              <span className="field-error">{errors.lastName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email <span className="required">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@ejemplo.com"
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Teléfono"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Dirección</label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Dirección"
            />
          </div>

          <div className="form-group">
            <label htmlFor="education">Educación</label>
            <input
              id="education"
              type="text"
              list="educationSuggestions"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              placeholder="Formación académica"
            />
            <datalist id="educationSuggestions">
              {educationSuggestions.map((s, i) => (
                <option key={i} value={s} />
              ))}
            </datalist>
          </div>

          <div className="form-group">
            <label htmlFor="workExperience">Experiencia Laboral</label>
            <input
              id="workExperience"
              type="text"
              list="workExperienceSuggestions"
              value={workExperience}
              onChange={(e) => setWorkExperience(e.target.value)}
              placeholder="Experiencia laboral relevante"
            />
            <datalist id="workExperienceSuggestions">
              {workExperienceSuggestions.map((s, i) => (
                <option key={i} value={s} />
              ))}
            </datalist>
          </div>

          <div className="form-group">
            <label htmlFor="cvFile">Subir CV (.pdf, .docx)</label>
            <input
              id="cvFile"
              type="file"
              accept=".pdf,.docx"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar Candidato"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCandidateForm;
