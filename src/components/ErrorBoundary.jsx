import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('3D scene fallback activated:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(160deg, #ffe2f2 0%, #eadcff 50%, #d6efff 100%)',
              color: '#b00020',
              textAlign: 'center',
              padding: 24,
              fontFamily: 'Fredoka, sans-serif',
            }}
          >
            <div>
              <div style={{ fontSize: '3rem', marginBottom: 8 }}>✨🎂✨</div>
              <p style={{ margin: 0, fontSize: '1.2rem' }}>
                Magical wonderland is sparkling softly!
              </p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
