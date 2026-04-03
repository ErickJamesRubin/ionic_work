import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Home.css';
import Login from '../components/Login';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Hi Everyone</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <Login/>
      </IonContent>
    </IonPage>
  );
};

const handleLogout = () => {
  localStorage.removeItem('auth_token');
  window.location.href = '/login';
};

<IonButton onClick={handleLogout}>Logout</IonButton>

export default Home;
