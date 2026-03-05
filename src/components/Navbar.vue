<template>
    <div class="nav">
   <router-link style="color: #0fb4e7;" class="nav-section" to="/">Home</router-link >
   <router-link class="nav-section" to="/Market">Market</router-link>
    </div>
</template>

<script>
    export default {
        
    }
</script>

<style scoped>


.nav{
     padding: 15px;
     text-align: center;
     position:sticky;
     /* border: 3px solid yellow; */
     text-align: center;   
     
}

.nav-section:hover{
    color: #0fb4e7;
}

.nav-section{
    list-style: none;
    text-decoration: none;
    margin: 20px;
     color: black;
    /* border: 1px solid red;  */
    
}






@media screen and (min-width: 300px) and (max-width: 768px) {
  .nav {
    width: 100%;

    /* border: 20px solid red; */
  }
}

</style>
