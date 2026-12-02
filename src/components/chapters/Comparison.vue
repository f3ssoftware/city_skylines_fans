<script setup lang="ts">
import Chapter from '../Chapter.vue'
import Checked from '../Checked.vue'
import { checkedOn, credit, rows } from '../../content/comparison'
import { gameName } from '../../content/types'
</script>

<template>
  <Chapter id="the-two-games" title="The two games, compared" :order="4">
    <Checked :date="checkedOn" />
    <div class="table-wrap">
      <table>
        <caption>
          Cities: Skylines and Cities: Skylines II, side by side.
        </caption>
        <thead>
          <tr>
            <th scope="col">Topic</th>
            <th scope="col">{{ gameName.skylines }}</th>
            <th scope="col">{{ gameName['skylines-2'] }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.topic">
            <th scope="row">{{ row.topic }}</th>
            <td>{{ row.skylines }}</td>
            <td>{{ row.skylines2 }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>{{ credit }}</p>
  </Chapter>
</template>
