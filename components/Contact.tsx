'use client'
import { useLanguage } from './LanguageProvider'
import { frenchCopy } from '@/lib/frenchCopy'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useForm } from '@/hooks/useForm'
import { Button } from './ui/Button'
import './Contact.css'

const Contact: React.FC = () => {
 const {language}=useLanguage()
 const tr=(value:string)=>language==='fr'?(frenchCopy[value]??value):value

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  })

  const { isLoading, error, success, submitForm, resetForm } = useForm()

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) resetForm()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await submitForm(formData)
    if (success) {
      setFormData({ name: '', email: '', company: '', subject: '', message: '' })
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{tr("Get In Touch")}</h2>
        <div className="contact-content">
          <div className="contact-info">
            {[
              { icon: Phone, label: tr("Phone"), value: '+1 (438) 796-●●●●' },
              { icon: Mail, label: tr("Email"), value: 'ahmedelbalal@ahmedelbalal.dev' },
              {
                icon: MapPin,
                label: tr("Location"),
                value: tr("Montreal, Canada"),
                sub: tr("Open to remote opportunities"),
              },
              {
                icon: Clock,
                label: tr("Response Time"),
                value: tr("Within 24 hours"),
                sub: tr("Usually faster"),
              },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="contact-item">
                <div className="contact-icon">
                  <Icon size={24} />
                </div>
                <div className="contact-details">
                  <h3>{label}</h3>
                  <p>{value}</p>
                  {sub && <small>{sub}</small>}
                </div>
              </div>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>            <div className="form-group">
            <label htmlFor="name">{tr("Name *")}</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={isLoading}
            />
          </div>
            <div className="form-group">
              <label htmlFor="email">{tr("Email *")}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">{tr("Company")}</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">{tr("Subject *")}</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                disabled={isLoading}
              >
                <option value="">{tr("Select a subject")}</option>
                <option value="hire">{tr("Project Collaboration")}</option>
                <option value="consulting">{tr("Consulting Inquiry")}</option>
                <option value="interview">{tr("Interview Request")}</option>
                <option value="other">{tr("Other")}</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">{tr("Message *")}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                disabled={isLoading}
                rows={5}
              />
            </div>

            {(error || success) && (
              <div className={`form-status ${success ? 'success' : 'error'}`}>
                {success ? '{tr("Message sent successfully!")}' : error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              icon={isLoading ? undefined : Send}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  {tr("Sending...")}
                </>
              ) : (
                '{tr("Send Message")}'
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
