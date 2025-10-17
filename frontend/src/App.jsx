import { Routes, Route, NavLink } from 'react-router-dom';
import styled from 'styled-components';
import ConnectHeader from './components/ConnectHeader';
import Home from './pages/Home';
import Piggy from './pages/Piggy';
import About from './pages/About';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(to bottom, #f9fafb, #e5e7eb);
`;

const Nav = styled.nav`
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  gap: 2rem;
  padding: 1rem 2rem;
`;

const StyledNavLink = styled(NavLink)`
  color: #6b7280;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    color: #667eea;
    background: #f3f4f6;
  }

  &.active {
    color: #667eea;
    background: #ede9fe;
  }
`;

const Main = styled.main`
  padding-bottom: 2rem;
`;

function App() {
  return (
    <AppContainer>
      <ConnectHeader />
      <Nav>
        <StyledNavLink to="/">Home</StyledNavLink>
        <StyledNavLink to="/piggy">My Piggy</StyledNavLink>
        <StyledNavLink to="/about">About</StyledNavLink>
      </Nav>
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/piggy" element={<Piggy />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Main>
    </AppContainer>
  );
}

export default App;
