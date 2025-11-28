import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const Home = () => (
  <div>
    <h1>Home Page</h1>
    <Card title='Login' bg='#e0f7fa'>
      <Input placeholder='Username' />
      <Input placeholder='Password' />
      <Button text='Login' bg='green' color='white' />
    </Card>
  </div>
);
export default Home;