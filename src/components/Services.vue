<template>
  <div style="background:  #ebf4fa;">
    <div class="services-head">
      <h1 style="font-size: 50px;">Services</h1>
      <p style="font-size: 22px; color: #0fb4e7;">Buy, Sell And Exchange Cryptocurrency</p>
    </div>
    <div class="parent">
      <div class="parent-one" style="display: flex;gap: 30px;">
        <div class="box-one">
          <img src="/src/assets/icon-a.png" alt="" />
          <p class="box-p">Currency Wallet</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
        <div class="box-one">
          <img src="/src/assets/icon-e.png" alt="" />
          <p class="box-p">Currency Transaction</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
        <div class="box-one">
          <img src="/src/assets/icon-9.png" alt="" />
          <p class="box-p">Bitcoin Investment</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
      </div>

      <div class="parent-one" style="display: flex;gap: 30px;">
        <div class="box-one">
          <img src="/src/assets/icon-c.png" alt="" />
          <p class="box-p">Currency Exchange</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
        <div class="box-one">
          <img src="/src/assets/icon-11.png" alt="" />
          <p class="box-p">Bitcoin Escrow</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
        <div class="box-one">
          <img src="/src/assets/icon-f.png" alt="" />
          <p class="box-p">Token Sale</p>
          <p class="p-tag">
            Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
            duo justo
          </p>
          <a href="#" class="read-more"
            >Read More
            <span class="arrow">=></span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style scoped>
.parent {
  display: grid;
  gap: 35px 35px;
  padding: 50px;
  /* margin: 0px 20px; */
  
  
}

.services-head {
  text-align: center;
  padding: 20px;
}
.box-one {
  /* border: 2px solid red; */
  align-content: center;
  background: white;
  padding: 40px;
 
}

.box-one:hover{
    transform: scale(0.9);
}


.read-more{
    text-decoration: none;
}
.box-p{
    font-size: 20px;
    font-weight: bold;
}












@media screen and (min-width: 300px) and (max-width: 768px) {
    .parent{
        /* flex-direction: column; */
        /* width: 90% !important; */
      
       
    }

    .parent-one{
      flex-direction: column;
    }

    .services-head p{
      font-size: 20px !important;
      margin-top: 10px;

    }

    .services-head h1{
      font-size: 28px !important;
      margin-top: 30px;

    }

    .box-one{
      padding: 30px 30px;
      
    }

    .box-p{
      margin-top: 20px;
    }

    .p-tag{
      margin-top: 20px;
      margin-bottom: 20px;
    }

   
  }
</style>
