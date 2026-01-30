import './App.css';
import BasicInput from './Basic Input Attributes/BasicInput';
import CheckBox from './CheckBox nd Radio Attributes/CheckBox';
import Radio from './CheckBox nd Radio Attributes/Radio';
import Length from './Length/Length';
import LowerCase from './Length/LowerCase';
import Validation from './Validation Attributes/Validation';

function App() {
  return (
    <div>
      <Length />
      <LowerCase />
      <BasicInput/>
      <Validation/>
      <CheckBox />
      <Radio />

    </div>
  );
}

export default App;
