import React from 'react';
import Login from './pages/Login';
import AppRoutes from './routes/AppRoutes';
import { useForm } from 'react-hook-form';
import Cookies from 'js-cookie'
import { Button } from './component/ui';
import { io } from 'socket.io-client';
import { Toaster, toast } from 'react-hot-toast';
import { useEffect } from 'react';
function App() {
  const socket = io('http://localhost:3000');
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const onSubmit = (data) => console.log(data);

  console.log(errors);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('websocket is connected');
    });
 socket.emit('register_user' , Cookies.get("id"))
    socket.on('complaint', (data) => {
      toast.success(data);
    });
    socket.on('notice', (data) => {
      toast.success(data);
    });
  }, []);


  return (
    <div className="App">
      {/* <h1>React Hook form</h1> */}

      {/* <form onSubmit={handleSubmit(onSubmit)}>
        <label>Firstname</label>
        <input
          name="firstname"
          type="text"
          {...register('firstname', {
            required: {
              value: true,
              message: 'Firstname is required',
            },
          })}
        />

        {errors.firstname ? (
          <p className="text-red-500 font-medium">
            {' '}
            {errors.firstname.message}
          </p>
        ) : null}

        <label>Lastname</label>
        <input
          name="lastname"
          type="text"
          {...register('lastname', {
            required: {
              value: true,
              message: 'Lastname is required',
            },
            minLength: {
              value: 3,
              message: 'atleast 3 character required',
            },
          })}
        />
        {errors.lastname ? (
          <p className="text-red-500 font-medium"> {errors.lastname.message}</p>
        ) : null}
        <Button variant="primary"> Submit</Button>
      </form> */}
      <Toaster />
      <AppRoutes />
    </div>
  );
}

export default App;

//notification module
//cloudinary module
//


//account 1 se login ==. connection ; event emit data tranfer
//account 2 se login ===> connection : event emit data tranfer ;
// complaint ==> status update => id ===> conenction id => only isse ko notificcation laiga;

//user login ==> cllient se hum ek event emit karenge jo user id ki id backend main laiga 

// userid ; scoket 
// ==> 