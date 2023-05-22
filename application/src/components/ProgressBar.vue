<template>
    <div class="progress-bar">
      <div class="progress-bar-inner" :style="progressStyle">
        <div v-if="progressPercentage !== 0" class="progress-text">{{ progressPercentage }}%</div>
      </div>
      <div class="thumb" :style="thumbStyle"></div>
      <div  v-if="remainingPercentage !== 0" class="remaining-text">{{ remainingPercentage }}%</div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      step: {
        type: Number,
        required: true
      },
      totalSteps: {
        type: Number,
        required: true
      }
    },
    computed: {
      progressStyle() {
        const progressPercentage = (this.step / this.totalSteps) * 100;
        return {
          width: `${progressPercentage}%`,
          backgroundColor: 'pink'
        };
      },
      thumbStyle() {
        let thumbPercentage = (this.step / this.totalSteps) * 100;
        if(thumbPercentage == 0){
            thumbPercentage = 1.5
        }
        return {
            left: `${thumbPercentage}%`,
            backgroundImage: `url(${require('@/assets/cloudia_navbar.png')})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'translate(-50%, -50%)',
            position: 'absolute',
            top: '50%',
            width: '40px',
            height: '40px'
        };
      },
      progressPercentage() {
        return Math.floor((this.step / this.totalSteps) * 100);
      },
      remainingPercentage() {
        return 100 - this.progressPercentage;
      }
    }
  };
  </script>
  
  <style>
  .progress-bar {
    width: 100%;
    height: 20px;
    background-color: #6c6c8c;
    position: relative;
    border-radius: 10px;
  }
  
  .progress-bar-inner {
    height: 100%;
    border-radius: 10px;
  }
  
  .thumb {
    position: absolute;
    top: 0;
  }
  
  .progress-text,
  .remaining-text {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    color: white;
    font-weight: bold;
    font-size: 12px;
    padding: 0 6px;
  }
  
  .progress-text {
    left: 4px;
  }
  
  .remaining-text {
    right: 4px;
  }
  </style>
  