import { useState } from 'react';
import Child from './child';

function Parent() {
  const [name, setName] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <h1>Hello {name}</h1>
      <Child name={name} handleChange={handleChange} />
    </div>
  );
}

export default Parent;
