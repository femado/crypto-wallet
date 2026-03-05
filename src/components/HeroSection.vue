<template>
  <div class="parent">
    <div class="text-content">
      <h2 class="" style="font-size: 5rem; font-weight: 50;">Make Better Life With Trusted CryptoCoin</h2>
      <p style="font-size: 21px;">
        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos.
        Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
      </p>
      <button class="hero-btn">Explore More</button>
    </div>
    <div style="margin: 70px 0px;">
      <img src="/src/assets/hero-1.png" class="animate__animated animate__pulse" alt="" width="500px" height="500px" />
    
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style scoped>

.parent{
    display: flex;
    justify-content: center;
    align-items: center;
    background:  #ebf4fa;    
}

.text-content{
    width: 50%;
    /* max-width: 900px; */
}
.hero-btn{
    padding: 15px 15px;
    border-radius: 10px;
    background: #0fb4e7;
    color: white;
    border: none;
}
.animate__pulse{
    animation-iteration-count: infinite;
    animation-duration: 3s;
}











@media screen and (min-width: 300px) and (max-width: 768px) {
    .parent{
        flex-direction: column;

        
       
    }
       
    
.text-content, h2{
    font-size: 35px !important;
    margin-top: 25px;
    
}

.text-content p{
    font-size: 17px !important;
    margin-top: 10px;
    font-weight: 100;
    

}

.animate__animated{
    width: 90%;
    margin: 15px;

}

.hero-btn{
    margin-top: 15px;
    padding: 25px 20px;
    font-size: 18px;
}

.text-content{
    /* margin-left: -150px; */
    width: 90%;
    /* border: 2px solid red; */
}
    
  
}
</style>
