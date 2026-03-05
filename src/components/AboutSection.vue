<template>
  <div class="parent">
    <div>
      <img class="about-img" src="/src/assets/about.png" alt="" width="500px" height="400px" />
    </div>
    <div class="text-content">
      <h3 style="font-size: 45px;line-height: 5px;">About Us</h3>
      <h5 style="font-size: 20px;color:#0fb4e7 ;">The Most Trusted Cryptocurrency Platform</h5>
      <p style="font-size: 21px;">
        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos.
        Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
      </p>
      <p style="font-size: 21px;">
        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos.
        Clita erat ipsum et lorem et sit.
      </p>
      <p style="font-size: 18px;">Tempor erat elitr rebum at clita</p>
      <p style="font-size: 18px;">Tempor erat elitr rebum at clita</p>
      <p style="font-size: 18px;">Tempor erat elitr rebum at clita</p>
       <button class="about-btn">Read More</button>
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
    gap: 40px;
    margin: 100px 0px;

}

.text-content{
    width: 50%;
    /* line-height: 15px; */
}

.about-btn{
     padding: 15px 15px;
    border-radius: 10px;
    background: #0fb4e7;
    color: white;
    border: none;
}









@media screen and (min-width: 300px) and (max-width: 768px) {
    .parent{
        flex-direction: column;
       
    }

    .about-img{
      width: 90%;
      margin: 15px;
    }

    .text-content{
      width: 90%;
      margin: 15px;
    }

    .text-content, h3, h5, p {
      margin-top: 30px;
    }

    .about-btn{
      margin-top: 20px;
      padding: 20px 20px;
      font-size: 18px;
    }

    .text-content h5{
      font-size: 23px !important;
    }

    .text-content h3{
      font-size: 30px !important;
    }

  }

</style>
