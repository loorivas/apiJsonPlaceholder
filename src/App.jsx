import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { UsersView } from './views/UsersView';
import { PostsView } from './views/PostsView';
import { UserDetailView } from './views/UserDetailView';
import './App.css';

export function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setCurrentView('user-detail');
  };

  return (
    <div className="app-layout">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />

      <main className="main-content">
        {currentView === 'home' && <HomeView onNavigate={setCurrentView} />}

        {currentView === 'users' && <UsersView onSelectUser={handleSelectUser} />}

        {currentView === 'posts' && <PostsView />}

        {currentView === 'user-detail' && (
          <UserDetailView
            user={selectedUser}
            onBack={() => setCurrentView('users')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
