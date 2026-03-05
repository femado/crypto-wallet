<template>
  <div class="parent">
    <table style="width: 100%">
      <tr class="thead">
        <th>Rank</th>
        <th>Name</th>
        <th>First Launch</th>
        <th>Last Updated</th>
        <th>Price</th>
        <th>Market cap</th>
      </tr>

      <tr class="tbody" v-for="coin in paginatedCoins" :key="coin.id">
        <td>{{ coin.rank }}</td>
        <td>{{ coin.name }}</td>
        <td>{{ coin.first_data_at }}</td>
        <td>{{ coin.last_updated }}</td>
        <td>{{ coin.quotes.USD.price }}</td>
        <td>{{ coin.quotes.USD.market_cap }}</td>
      </tr>
    </table>
    <div class="pagination">
      <button class="pagination-btn" @click="prevPage" :disabled="currentPage === 1">Prev</button>

      <button class="pagination-btn" @click="nextPage" :disabled="currentPage >= totalPage">
        Next
      </button>
    </div>
  </div>
</template>
<script>
import TotalTransaction from '@/components/TotalTransaction.vue'
import axios from 'axios'

export default {
  data() {
    return {
      coins: [],
      currentPage: 1,
      perPage: 20,
    }
  },

  computed: {
    totalPage() {
      return Math.ceil(this.coins.length / this.perPage)
    },

    paginatedCoins() {
      const start = (this.currentPage - 1) * this.perPage
      const end = start + this.perPage
      return this.coins.slice(start, end)
    },
  },

  methods: {
    async fetchData() {
      const res = await axios.get('https://api.coinpaprika.com/v1/tickers/')
      this.coins = res.data.slice(0, 2000)
    },

    nextPage() {
      if (this.currentPage < this.totalPage) {
        this.currentPage++
      }
    },

    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
  },

  mounted() {
    this.fetchData()
  },
}
</script>

<style scoped>
table {
  text-align: center;
  margin-top: 50px;
  border-collapse: collapse;
  background: #ebf4fa;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.thead th {
  padding: 16px;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.5px;
}

.tbody td {
  padding: 14px 16px;
  font-size: 14px;
  border-bottom: 1px solid #0fb4e7;
}

.tbody:last-child td {
  border-bottom: none;
}

.pagination {
  margin-top: 20px;
  text-align: center;
}

.pagination-btn {
  background: #ebf4fa;
  border: none;
  padding: 8px 14px;
  margin: 0 5px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s ease;
}

.pagination-btn:hover {
  background: #0fb4e7;
}

@media screen and (min-width: 300px) and (max-width: 768px) {
 table{
  width: 100%;
  
  
}

.thead th{
  display: block;
  padding: 10px;
  
  
}

.tbody td{
  display: block;
  
 
}

.parent{
  width: 100%;
  overflow-x: auto;
}

}
</style>
