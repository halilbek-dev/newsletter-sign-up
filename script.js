function successMassege() {
  document.body.innerHTML = `
    <head>
      <style>
        .section-3 {
          display: flex;
          justify-content: center;
          flex-direction: column;
          width: 340px;
          height: 340px;
          background-color: white;
          border: none;
          border-radius: 10px;
          padding: 40px;
        }

        .desc-4 {
          width: 300px;
          font-size: 16px;
          font-weight: 430;
          line-height: 20px;
          margin-top: 12px;
        }


        .success-icon {
          width: 50px;
        }

        .thank-title {
          font-size: 45px;
          font-weight: 700;
          color: hsl(234, 29%, 20%);
          margin-top: 20px;
        }

        .skip {
          height: 55px;
          width: 100%;
          text-align: center;
          border: none;
          border-radius: 10px;
          color: white;
          background: hsl(234, 29%, 20%);
          font-weight: 450;
          font-size: 16px;
          cursor: pointer;
          margin-top: 25px;
          transition: background-color 0.1s;
          text-decpration: none;
        }

        .skip:hover {
          background: hsl(4, 100%, 67%)
        }

      </style>
    </head>

    <section class="section-3">
    <img src="./assets/images/icon-success.svg" class="success-icon">
    <h1 class="thank-title">Thanks for subscribing!</h1>

    <p class="desc-4">A confirmation email has been sent to <strong>ash@loremcompany.com</strong>. 
    Please open it and click the button inside to confirm your subscription.</p>

    <a href="index.html"><button class="skip" >Dismiss message</button></a>
    </section>
  `;
}


