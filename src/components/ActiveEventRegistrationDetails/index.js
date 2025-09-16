// Write your code here
import {Component} from 'react'
import './index.css'

class ActiveEventRegistrationDetails extends Component {
  renderYetToRegisterView = () => {
    return (
      <div className="rendered-containder">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
          alt="yet to register"
          className="yet-registation-image"
        />
        <p className="description">
          A live performance brings so much to your relationship with dance"\
        </p>
        <button className="button">"Register Here"</button>
      </div>
    )
  }

  renderRegisteredView = () => {
    return (
      <div className="rendered-containder">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
          alt="registered"
          className="registerd-image"
        />
        <h1 className="bold-description">
          You have already registered for the event
        </h1>
      </div>
    )
  }

  renderRegistrationClosedView = () => {
    return (
      <div className="rendered-containder">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
          alt="registrations closed"
          className="closed-registation-image"
        />
        <h1 className="bold-description">Registrations Are Closed Now!</h1>
        <p className="description">Stay tuned. We will reopen</p>
      </div>
    )
  }

  render() {
    const {itemDetails} = this.props
    const {registrationStatus} = itemDetails
    const statusConstants = {
      yetTORegister: 'YET_TO_REGISTER',
      registered: 'REGISTERED',
      registrationsClosed: 'REGISTRATIONS_CLOSED',
    }
    switch (registrationStatus) {
      case statusConstants.yetTORegister:
        return this.renderYetToRegisterView()
      case statusConstants.registered:
        return this.renderRegisteredView()
      case statusConstants.registrationsClosed:
        return this.renderRegistrationClosedView()
      default:
        return null
    }
  }
}

export default ActiveEventRegistrationDetails
