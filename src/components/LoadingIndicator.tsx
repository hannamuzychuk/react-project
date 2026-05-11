import { Component } from 'react'

export class LoadingIndicator extends Component {
  render() {
    return (
      <p className="loading-state" role="status" aria-live="polite">
        Loading...
      </p>
    )
  }
}
