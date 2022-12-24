<template>
  <div class="background container d-flex align-items-center">
    <div class="div text-center flex-grow-1">
      <FortuneWheel
        class="prova"
        type="image"
        :useWeight="true"
        :prizes="prizes"
        :angleBase="-10"
        @rotateStart="onImageRotateStart"
        @rotateEnd="onRotateEnd"
      >
        <img
          slot="wheel"
          :src="require('../assets/fortuneWheelObjectWords.png')"
          style="max-width: 500px; max-height: 500px"
        />
        <img
          slot="button"
          :src="require('../assets/fortunewheelPointer.png')"
          style="max-width: 150px; max-height: 150px"
        />
      </FortuneWheel>
    </div>
  </div>
</template>

<script>
import FortuneWheel from "vue-fortune-wheel";
import "vue-fortune-wheel/lib/vue-fortune-wheel.css";
export default {
  name: "HomeView",
  components: {
    FortuneWheel,
  },
  data() {
    return {
      prizes: [
        {
          id: 1, //* The unique id of each prize, an integer greater than 0
          name: "Blue", // Prize name, display value when type is canvas (this parameter is not needed when type is image)
          value: "Blue's value", //* Prize value, return value after spinning
          bgColor: "#45ace9", // Background color (no need for this parameter when type is image)
          color: "#ffffff", // Font color (this parameter is not required when type is image)
          probability: 30, //* Probability, up to 4 decimal places (the sum of the probabilities of all prizes
          weight: 1, // Weight, if useWeight is true, the probability is calculated by weight (weight must be an integer), so probability is invalid
        },
        {
          id: 2,
          name: "Red",
          value: "Red's value",
          bgColor: "#dd3832",
          color: "#ffffff",
          probability: 40,
          weight: 1,
        },
        {
          id: 3,
          name: "Yellow",
          value: "Yellow's value",
          bgColor: "#fef151",
          color: "#ffffff",
          probability: 30,
          weight: 1,
        },
      ],
    };
  },
  methods: {
    onCanvasRotateStart(rotate) {
      if (this.canvasVerify) {
        const verified = true;
        this.DoServiceVerify(verified, 2000).then((verifiedRes) => {
          if (verifiedRes) {
            rotate();
            this.canvasVerify = false;
          } else {
            alert("Not verified");
          }
        });
        return;
      }
    },
    onRotateEnd(prize) {
      alert(prize.value);
    },
  },
};
</script>

<style scoped>
.background {
  background-image: url("../assets/wheel-bg.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
  position: absolute;
}

.prova {
  @media only screen and (max-width: 768px) {
    width: 400px !important;
  }
  @media only screen and (min-width: 992px) {
    width: 500px !important;
  }
  
}
</style>
