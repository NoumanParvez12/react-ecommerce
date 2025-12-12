import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'



      

function App() {

        const [chatMessages, setChatMessages] = useState([{

          message: 'hello Chatbot',
          sender: 'user',
          id: 'id1'
        },{
          message: 'Hello! How can I help you?',
          sender: 'robot',
          id: 'id2'
        },{
          message:'can you get me todays date?',
          sender: 'user',
          id: 'id3'
        },{
          message: 'Today is December 7',
          sender: 'robot',
          id: 'id4'
        },{
          message: 'Okay',
          sender: 'user',
          id: 'id5'
        }]);
        //const [chatMessages,setChatMessages] = array;
        //const chatMessages = array[0];
        //const setChatMessages = array[1];//use this function to update the data


        return (
            <div className="app-container">
              <ChatMessages 
                chatMessages={chatMessages}
              />
              <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
              />
            </div>
        );
      }


export default App
