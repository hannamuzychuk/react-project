import { Component } from 'react'

interface ErrorMessageProps {
  message: string
}

export class ErrorMessage extends Component<ErrorMessageProps> {
  render() {
    return <p className="error-state">{this.props.message}</p>
  }
}
