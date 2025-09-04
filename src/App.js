import logo from './logo.svg';
import './App.css';
import { Button, Container } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import AirlineSeatLegroomReducedIcon from '@mui/icons-material/AirlineSeatLegroomReduced';
import Header from './components/Header';
import Post from './components/Post';
import BlogPostDetail from './components/Forms';


function App() {
  return (
    <Container>
      <Header/>
      <Post/>
    
    <BlogPostDetail/>
      </Container>
  
  );
}

export default App;
