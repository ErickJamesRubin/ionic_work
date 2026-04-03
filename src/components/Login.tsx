import './Login.css';
import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText
} from '@ionic/react';
import { useHistory } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  // 🔥 CLEAR any weird cached values
  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    if (email === 'test@test.com' && password === '123456') {
      localStorage.setItem('auth_token', 'dummy_token');
      history.push('/home');
    } else {
      setError('Invalid credentials.');
    }
  };

  return (
    <IonPage>
      <IonContent className="login-content">
        <div className="login-container">
          <div className="login-card">
            <h2 className="login-title">Welcome Back</h2>

            {error && (
              <IonText color="danger">
                <p className="error-text">{error}</p>
              </IonText>
            )}

            {/* 🔥 FORM wrapper to block autofill */}
            <form autoComplete="off">
              
              <IonItem className="input-item">
                <IonLabel position="floating">Email</IonLabel>
                <IonInput
                  name="no-email"
                  type="email"
                  value={email || ''}
                  autocomplete="new-password"
                  onIonChange={e => setEmail(e.detail.value || '')}
                />
              </IonItem>

              <IonItem className="input-item">
                <IonLabel position="floating">Password</IonLabel>
                <IonInput
                  name="no-password"
                  type="password"
                  value={password || ''}
                  autocomplete="new-password"
                  onIonChange={e => setPassword(e.detail.value || '')}
                />
              </IonItem>

            </form>

            <IonButton
              expand="block"
              className="login-button"
              onClick={handleLogin}
            >
              LOGIN
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;