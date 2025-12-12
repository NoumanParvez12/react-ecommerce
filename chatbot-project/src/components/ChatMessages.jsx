import { useRef,useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'

function ChatMessages({ chatMessages }) {

        const chatMessagesRef = useRef(null);

        useEffect(() => {
         const containerElem = chatMessagesRef.current;
         if (containerElem){
          containerElem.scrollTop = containerElem.scrollHeight;
         }
        }, [chatMessages]);

       
//in react we should not modify the data directly . we shold make a copy first
        return (

          <div className="chat-messages-container"
            ref={chatMessagesRef}>

            {chatMessages.map((chatMessage) => {
                  return (
                    <ChatMessage 
                    message={chatMessage.message}
                    sender={chatMessage.sender}
                    key={chatMessage.id}
                    />
                  );

                  })}
          </div>
            );
      }

      export default ChatMessages;//Default export when want to export one fn from a file