import React from 'react';

import './App.css'
import axios from 'axios';

//_rgba(250,0,0,0.05)   _rgba(252,035,002,0.1)

/* Darker shadow (from bottom-right) */
// inset 5px 5px 10px #2a2a2a,
/* Lighter shadow (from top-left) */
// inset -5px -5px 10px #404040;


// box - shadow:
// /* Inner shadow for the "pressed" look */
// inset 7px 7px 15px #2a2a2a,
// inset - 7px - 7px 15px #404040;

const handleEmailSend = async (e) => {
  e.preventDefault();
  const form = e.target
  const name = form.name.value;
  const email = form.email.value;
  const subject = form.subject.value;
  const message = form.message.value;
  const emailData = { name, email, subject, message };

  const sendEmail = await axios.post('http://localhost:5000/message-sender', emailData)

  console.log(sendEmail);
}

// Hello, I made a message sender, which will send an automated message to users' emails.

const App = () => {
  return (
    <div className='min-h-screen place-content-center bg-base-300 place-items-center'>
      <div className="max-w-sm w-full">
        <form
          onSubmit={handleEmailSend}
          style={{
            // boxShadow: "10px 10px 20px #babecc, -10px -10px 20px #fff"
            boxShadow: "inset 5px 5px 10px #fff, inset -5px -5px 10px #babecc"
          }}
          className=' bg-base-300 p-5 rounded-xl  space-y-2 shadow-[10px_10px_20px,-10px_-10px_20px_kdfs;] '>

          {/* Name */}
          <fieldset className='fieldset '>
            {/* <label className="label">Name</label> */}
            <input
              name='name'
              type="text"
              style={{
                boxShadow: " 5px 5px 10px #babecc,  -5px -5px 10px #fff "
              }}
              placeholder="Your Name"
              className="input w-full border-0" />
          </fieldset>

          {/* Email */}
          <fieldset className='fieldset'>
            <label className="input validator w-full">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input name='email' type="email" placeholder="Your Email" required />
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </fieldset>

          {/* Subject */}
          <fieldset className='fieldset '>
            {/* <label className="label">Name</label> */}
            <input
              type="text"
              name='subject'
              placeholder="Subject"
              className="input w-full" />
          </fieldset>

          {/* Your Message */}
          <fieldset className='fieldset'>
            <textarea
              name='message'
              className="textarea w-full"
              placeholder="Your Message"></textarea>
          </fieldset>

          <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity" role='submit'>
            Send Message
          </button>

          {/* <input className='btn w-full' type="submit" value='Send Message' /> */}

        </form>
      </div>
    </div>
  );
};

export default App;