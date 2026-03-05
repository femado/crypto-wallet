<template>
    <div class="parent">
        <div class="parent-one" style="line-height: 0;">
            <img class="img" src="/src/assets/icon-9.png" alt="">
            <p style="font-size:50px;">123456</p>
            <p class="p-tag" style="font-size: 20px; color:#0fb4e7;"> Total Transactions</p>
        </div>
        <div class="parent-one" style="line-height: 0;">
            <img src="/src/assets/icon-10.png" alt="">
            <p style="font-size:50px;">123456</p>
            <p class="p-tag" style="font-size: 20px; color:#0fb4e7;"> Monthly Transactions</p>
        </div>
        <div class="parent-one" style="line-height: 0;">
            <img src="/src/assets/icon-11.png" alt="">
            <p style="font-size:50px;">123456</p>
            <p class="p-tag" style="font-size: 20px; color:#0fb4e7;"> Total Transactions</p>
        </div>

    </div>
</template>

<script>
    export default {
        
    }
</script>

<style  scoped>
.parent{
    display: flex;
    justify-content: space-between;
    text-align: center;
    padding: 70px 130px;
    background: #ebf4fa; 

}







@media screen and (min-width: 300px) and (max-width: 768px) {
    .parent{
        flex-direction: column;

    }

    .parent-one{
        margin-top: 40px;
        line-height: 50px !important;
        width: 100%;

    }

    .p-tag{
        font-size: 22px !important;
        /* line-height: 18px; */
        
    }

}


</style>