// Monthly Sales Chart

const salesChart = document.getElementById('salesChart');

new Chart(salesChart, {
  type: 'bar',

  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

    datasets: [{
      label: 'Sales',

      data: [120000, 190000, 300000, 250000, 220000, 350000],

      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6',
        '#06b6d4'
      ],

      borderRadius: 10
    }]
  },

  options: {
    responsive: true,

    plugins: {
      legend: {
        display: false
      }
    }
  }
});


// Region Pie Chart

const regionChart = document.getElementById('regionChart');

new Chart(regionChart, {
  type: 'doughnut',

  data: {
    labels: ['North', 'South', 'East', 'West'],

    datasets: [{
      data: [35, 25, 20, 20],

      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444'
      ]
    }]
  },

  options: {
    responsive: true
  }
});