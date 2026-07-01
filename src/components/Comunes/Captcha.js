import React from 'react'
import {
  GoogleReCaptchaProvider,
  GoogleReCaptcha
} from 'react-google-recaptcha-v3';

const siteKey = process.env.REACT_APP_SITE_KEY;

function Captcha() {
  const handleVerify = () => {
    console.log('Captcha');
  }
  return (
    <div >
      <div id="divCaptcha"></div>
      <GoogleReCaptchaProvider
        reCaptchaKey={siteKey}
        scriptProps={{
          async: false,
          defer: false,
          appendTo: "head",
          nonce: undefined,
        }}
        container={{ // optional to render inside custom element
          element: "divCaptcha",
          parameters: {
            badge: 'inline', // optional, default undefined
            theme: 'dark', // optional, default undefined
          }
        }}>
        <GoogleReCaptcha onVerify={handleVerify} />
      </GoogleReCaptchaProvider>
    </div>
  )
}

export default Captcha